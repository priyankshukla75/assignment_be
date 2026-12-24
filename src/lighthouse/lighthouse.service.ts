import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { isIP } from 'node:net';
import {
  LighthouseAnalysisStatus,
  LighthouseDevice,
} from '../generated/prisma/client.js';
import type { LighthouseAnalysis } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { loadEnvironment } from '../config/environment.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { LighthouseQueueService } from './lighthouse-queue.service.js';
import type { LighthouseHistoryDto } from './dto/lighthouse-history.dto.js';
import type { AnalyzeWebsiteDto } from './dto/analyze-website.dto.js';

const deviceToDatabase = {
  mobile: LighthouseDevice.MOBILE,
  desktop: LighthouseDevice.DESKTOP,
};

const statusToDatabase = {
  pending: LighthouseAnalysisStatus.PENDING,
  processing: LighthouseAnalysisStatus.PROCESSING,
  completed: LighthouseAnalysisStatus.COMPLETED,
  failed: LighthouseAnalysisStatus.FAILED,
};

@Injectable()
export class LighthouseService {
  private readonly environment = loadEnvironment();

  constructor(
    private readonly prisma: PrismaService,
    private readonly fetcher: SafeWebsiteFetcher,
    private readonly queue: LighthouseQueueService,
  ) {}

  async submit(userId: string, input: AnalyzeWebsiteDto) {
    if (this.environment.LIGHTHOUSE_ALLOWED_HOSTS.length === 0) {
      throw new ServiceUnavailableException(
        'Lighthouse is disabled. Configure LIGHTHOUSE_ALLOWED_HOSTS with authorized domains.',
      );
    }

    const url = this.parseAndAuthorizeHost(input.url);
    const ownsProject = await this.prisma.project.findMany({
      where: { userId },
      select: { domain: true },
    });
    if (
      !ownsProject.some(
        (project) =>
          new URL(project.domain).hostname
            .toLowerCase()
            .replace(/\.$/, '') === url.hostname,
      )
    ) {
      throw new ForbiddenException(
        'Add this authorized website to your projects before analyzing it.',
      );
    }

    const target = await this.fetcher.validatePublicTarget(url.toString());
    const device = input.device;
    const storedDevice = deviceToDatabase[device];
    const existing = await this.prisma.lighthouseAnalysis.findFirst({
      where: {
        userId,
        url: target.url.toString(),
        device: storedDevice,
        status: {
          in: [
            LighthouseAnalysisStatus.PENDING,
            LighthouseAnalysisStatus.PROCESSING,
          ],
        },
      },
    });
    if (existing) return this.toResponse(existing);

    const analysis = await this.prisma.lighthouseAnalysis.create({
      data: {
        userId,
        url: target.url.toString(),
        device: storedDevice,
        status: LighthouseAnalysisStatus.PENDING,
      },
    });

    try {
      await this.queue.enqueue(analysis.id, target, device);
    } catch (error) {
      await this.prisma.lighthouseAnalysis.update({
        where: { id: analysis.id },
        data: {
          status: LighthouseAnalysisStatus.FAILED,
          errorMessage:
            error instanceof Error
              ? error.message
              : 'Lighthouse job could not be queued.',
          completedAt: new Date(),
        },
      });
      throw error;
    }

    return this.toResponse(analysis);
  }

  async status(userId: string, jobId: string) {
    const analysis = await this.prisma.lighthouseAnalysis.findFirst({
      where: { id: jobId, userId },
      select: {
        id: true,
        status: true,
        progress: true,
        errorMessage: true,
        createdAt: true,
        updatedAt: true,
        completedAt: true,
      },
    });
    if (!analysis) throw new NotFoundException('Analysis not found');
    return {
      jobId: analysis.id,
      status: analysis.status.toLowerCase(),
      progress: analysis.progress,
      errorMessage: analysis.errorMessage,
      createdAt: analysis.createdAt,
      updatedAt: analysis.updatedAt,
      completedAt: analysis.completedAt,
    };
  }

  async result(userId: string, analysisId: string) {
    const analysis = await this.prisma.lighthouseAnalysis.findFirst({
      where: { id: analysisId, userId },
    });
    if (!analysis) throw new NotFoundException('Analysis not found');
    if (analysis.status !== LighthouseAnalysisStatus.COMPLETED) {
      throw new ConflictException(
        'Analysis is not complete. Check its status and progress first.',
      );
    }
    return this.toResponse(analysis);
  }

  async history(userId: string, query: LighthouseHistoryDto) {
    const where = {
      userId,
      ...(query.url
        ? { url: { contains: query.url, mode: 'insensitive' as const } }
        : {}),
      ...(query.device ? { device: deviceToDatabase[query.device] } : {}),
      ...(query.status ? { status: statusToDatabase[query.status] } : {}),
    };
    const [items, total] = await Promise.all([
      this.prisma.lighthouseAnalysis.findMany({
        where,
        orderBy: { createdAt: query.sort },
        skip: (query.page - 1) * query.limit,
        take: query.limit,
      }),
      this.prisma.lighthouseAnalysis.count({ where }),
    ]);
    return {
      items: items.map((item) => this.toResponse(item)),
      page: query.page,
      limit: query.limit,
      total,
    };
  }

  private parseAndAuthorizeHost(input: string): URL {
    let url: URL;
    try {
      url = new URL(input);
    } catch {
      throw new ForbiddenException('A valid public website URL is required.');
    }
    const hostname = url.hostname
      .replace(/^\[|\]$/g, '')
      .toLowerCase()
      .replace(/\.$/, '');
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      url.username ||
      url.password ||
      (url.port && url.port !== (url.protocol === 'https:' ? '443' : '80')) ||
      isIP(hostname) !== 0 ||
      !this.environment.LIGHTHOUSE_ALLOWED_HOSTS.includes(hostname)
    ) {
      throw new ForbiddenException(
        'Analysis is limited to configured, authorized website domains.',
      );
    }
    url.hostname = hostname;
    url.hash = '';
    return url;
  }

  private toResponse(analysis: LighthouseAnalysis) {
    return {
      id: analysis.id,
      jobId: analysis.id,
      url: analysis.url,
      device: analysis.device.toLowerCase(),
      status: analysis.status.toLowerCase(),
      progress: analysis.progress,
      scores: {
        performance: analysis.performanceScore,
        accessibility: analysis.accessibilityScore,
        bestPractices: analysis.bestPracticesScore,
        seo: analysis.seoScore,
      },
      metrics: analysis.metrics,
      audits: analysis.audits,
      recommendations: analysis.aiRecommendations,
      errorMessage: analysis.errorMessage,
      createdAt: analysis.createdAt,
      updatedAt: analysis.updatedAt,
      completedAt: analysis.completedAt,
    };
  }
}
