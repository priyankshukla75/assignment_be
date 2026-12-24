import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { InvalidProjectDomainError, normalizeProjectDomain } from './domain.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectScheduleDto } from './dto/update-project-schedule.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly fetcher: SafeWebsiteFetcher,
    private readonly plans: PlanService,
  ) {}

  list(userId: string) {
    return this.prisma.project.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: {
        audits: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            id: true,
            status: true,
            overallScore: true,
            createdAt: true,
            _count: { select: { issues: true, pages: true } },
          },
        },
        _count: { select: { audits: true } },
      },
    });
  }

  async create(userId: string, input: CreateProjectDto) {
    const domain = this.normalizeDomain(input.domain);
    const snapshot = await this.plans.getSnapshot(userId);
    const projectCount = await this.prisma.project.count({ where: { userId } });
    if (
      snapshot.limits.maxWebsites !== null &&
      projectCount >= snapshot.limits.maxWebsites
    ) {
      throw new ForbiddenException(
        `${snapshot.limits.name} plan allows up to ${snapshot.limits.maxWebsites} website(s). Upgrade your plan to add more.`,
      );
    }
    await this.verifyLiveWebsite(domain);
    try {
      return await this.prisma.project.create({
        data: {
          userId,
          name: input.name.trim(),
          domain,
          auditIntervalMinutes: snapshot.limits.minimumIntervalMinutes,
          nextScheduledAt: new Date(
            Date.now() + snapshot.limits.minimumIntervalMinutes * 60_000,
          ),
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This website is already in your projects');
      }
      throw error;
    }
  }

  async update(userId: string, projectId: string, input: UpdateProjectDto) {
    const existing = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });
    if (!existing) throw new NotFoundException('Project not found');
    const domain =
      input.domain === undefined ? undefined : this.normalizeDomain(input.domain);
    if (domain) await this.verifyLiveWebsite(domain);
    try {
      return await this.prisma.project.update({
        where: { id: projectId },
        data: {
          ...(input.name === undefined ? {} : { name: input.name.trim() }),
          ...(domain === undefined ? {} : { domain }),
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This website is already in your projects');
      }
      throw error;
    }
  }

  async updateSchedule(
    userId: string,
    projectId: string,
    input: UpdateProjectScheduleDto,
  ) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
      select: { id: true, scheduleEnabled: true },
    });
    if (!project) throw new NotFoundException('Project not found');
    const snapshot = await this.plans.getSnapshot(userId);
    if (input.intervalMinutes < snapshot.limits.minimumIntervalMinutes) {
      throw new ForbiddenException(
        `${snapshot.limits.name} plan requires an interval of at least ${snapshot.limits.minimumIntervalMinutes} minutes.`,
      );
    }
    if (input.enabled && !project.scheduleEnabled) {
      const activeSchedules = await this.prisma.project.count({
        where: { userId, scheduleEnabled: true },
      });
      if (
        snapshot.limits.maxWebsites !== null &&
        activeSchedules >= snapshot.limits.maxWebsites
      ) {
        throw new ForbiddenException(
          'Your plan does not have another scheduled website slot. Upgrade your plan or disable another schedule.',
        );
      }
    }
    return this.prisma.project.update({
      where: { id: project.id },
      data: {
        scheduleEnabled: input.enabled,
        auditIntervalMinutes: input.intervalMinutes,
        nextScheduledAt: input.enabled
          ? new Date(Date.now() + input.intervalMinutes * 60_000)
          : null,
      },
    });
  }

  async remove(userId: string, projectId: string): Promise<{ success: true }> {
    const result = await this.prisma.project.deleteMany({
      where: { id: projectId, userId },
    });
    if (result.count === 0) throw new NotFoundException('Project not found');
    return { success: true };
  }

  private normalizeDomain(value: string): string {
    try {
      return normalizeProjectDomain(value);
    } catch (error) {
      if (
        error instanceof TypeError ||
        error instanceof InvalidProjectDomainError
      ) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  private async verifyLiveWebsite(domain: string): Promise<void> {
    const response = await this.fetcher.fetchHomepage(domain);
    if (response.statusCode < 200 || response.statusCode >= 400) {
      throw new BadRequestException(
        `Website returned HTTP ${response.statusCode}; only live public websites can be added.`,
      );
    }
  }
}
