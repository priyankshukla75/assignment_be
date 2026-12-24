import {
  ConflictException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { PlanService } from '../billing/plan.service.js';
import { AuditQueueService } from './audit-queue.service.js';

@Injectable()
export class AuditsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queue: AuditQueueService,
    private readonly plans: PlanService,
  ) {}

  async start(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });
    if (!project) throw new NotFoundException('Project not found');

    const activeAudit = await this.prisma.audit.findFirst({
      where: {
        projectId,
        status: { in: [AuditStatus.QUEUED, AuditStatus.RUNNING] },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (activeAudit) {
      throw new ConflictException('An audit is already queued or running for this website.');
    }

    const plan = await this.plans.getSnapshot(userId);
    const audit = await this.prisma.audit.create({
      data: {
        projectId,
        status: AuditStatus.QUEUED,
        priority: plan.limits.priority,
      },
    });
    try {
      await this.queue.enqueue(audit.id, plan.limits.priority);
    } catch (error) {
      await this.prisma.audit.update({
        where: { id: audit.id },
        data: {
          status: AuditStatus.FAILED,
          completedAt: new Date(),
          error: 'The background audit queue is unavailable. Check Redis configuration.',
        },
      });
      if (error instanceof ServiceUnavailableException) throw error;
      throw new ServiceUnavailableException(
        'The background audit queue is unavailable. Check Redis configuration.',
      );
    }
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

}
