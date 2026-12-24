import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import {
  analyzeHomepage,
  extractHomepageMetadata,
} from './homepage-analyzer.js';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import { SafeWebsiteFetcher } from './safe-website-fetcher.js';

@Injectable()
export class AuditsService {
  private readonly logger = new Logger(AuditsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly fetcher: SafeWebsiteFetcher,
    private readonly performanceAnalysis: PerformanceAnalysisService,
  ) {}

  async start(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });
    if (!project) throw new NotFoundException('Project not found');

    const audit = await this.prisma.audit.create({
      data: { projectId, status: AuditStatus.RUNNING, startedAt: new Date() },
    });
    setImmediate(() => {
      void this.run(audit.id, project.domain).catch((error: unknown) => {
        this.logger.error(
          `Audit ${audit.id} failure could not be persisted`,
          error instanceof Error ? error.stack : undefined,
        );
      });
    });
    return audit;
  }

  async listForProject(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
      select: { id: true },
    });
    if (!project) throw new NotFoundException('Project not found');
    return this.prisma.audit.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { issues: true, pages: true } } },
    });
  }

  async get(userId: string, auditId: string) {
    const audit = await this.prisma.audit.findFirst({
      where: { id: auditId, project: { userId } },
      include: {
        pages: { orderBy: { createdAt: 'asc' } },
        issues: { orderBy: [{ severity: 'asc' }, { createdAt: 'asc' }] },
        project: { select: { id: true, name: true, domain: true } },
      },
    });
    if (!audit) throw new NotFoundException('Audit not found');
    const severityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, INFO: 4 };
    audit.issues.sort(
      (left, right) =>
        severityOrder[left.severity] - severityOrder[right.severity],
    );
    return audit;
  }

  async updateIssueStatus(
    userId: string,
    auditId: string,
    issueId: string,
    status: 'OPEN' | 'IN_PROGRESS' | 'FIXED' | 'IGNORED',
  ) {
    const issue = await this.prisma.auditIssue.findFirst({
      where: { id: issueId, auditId, audit: { project: { userId } } },
      select: { id: true },
    });
    if (!issue) throw new NotFoundException('Issue not found');
    return this.prisma.auditIssue.update({
      where: { id: issueId },
      data: { status },
    });
  }

  private async run(auditId: string, projectUrl: string): Promise<void> {
    try {
      const response = await this.fetcher.fetchHomepage(projectUrl);
      const metadata = extractHomepageMetadata(response.body);
      const page = await this.prisma.crawledPage.create({
        data: {
          auditId,
          url: response.finalUrl,
          statusCode: response.statusCode,
          title: metadata.title,
          description: metadata.description,
          canonical: metadata.canonical,
          h1Count: metadata.h1Count,
        },
      });
      const findings = analyzeHomepage(response);
      if (findings.length > 0) {
        await this.prisma.auditIssue.createMany({
          data: findings.map((finding) => ({
            auditId,
            pageId: page.id,
            ...finding,
            affectedUrl: response.finalUrl,
            source: 'rule-based',
          })),
        });
      }
      const performanceAnalysis = await this.performanceAnalysis.analyze(
        response,
        findings,
      );
      await this.prisma.audit.update({
        where: { id: auditId },
        data: {
          status: AuditStatus.COMPLETED,
          completedAt: new Date(),
          performanceAnalysis,
        },
      });
    } catch (error) {
      this.logger.error(
        `Audit ${auditId} could not be completed`,
        error instanceof Error ? error.stack : undefined,
      );
      await this.prisma.audit.update({
        where: { id: auditId },
        data: {
          status: AuditStatus.FAILED,
          completedAt: new Date(),
          error:
            'The website could not be analyzed. Verify its public HTTP or HTTPS address.',
        },
      });
    }
  }
}
