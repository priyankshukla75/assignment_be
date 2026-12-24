var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, ServiceUnavailableException, } from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { PlanService } from '../billing/plan.service.js';
import { AuditQueueService } from './audit-queue.service.js';
let AuditsService = class AuditsService {
    prisma;
    queue;
    plans;
    constructor(prisma, queue, plans) {
        this.prisma = prisma;
        this.queue = queue;
        this.plans = plans;
    }
    async start(userId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!project)
            throw new NotFoundException('Project not found');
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
        }
        catch (error) {
            await this.prisma.audit.update({
                where: { id: audit.id },
                data: {
                    status: AuditStatus.FAILED,
                    completedAt: new Date(),
                    error: 'The background audit queue is unavailable. Check Redis configuration.',
                },
            });
            if (error instanceof ServiceUnavailableException)
                throw error;
            throw new ServiceUnavailableException('The background audit queue is unavailable. Check Redis configuration.');
        }
        return audit;
    }
    async listForProject(userId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, userId },
            select: { id: true },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        return this.prisma.audit.findMany({
            where: { projectId },
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { issues: true, pages: true } } },
        });
    }
    async get(userId, auditId) {
        const audit = await this.prisma.audit.findFirst({
            where: { id: auditId, project: { userId } },
            include: {
                pages: { orderBy: { createdAt: 'asc' } },
                issues: { orderBy: [{ severity: 'asc' }, { createdAt: 'asc' }] },
                project: { select: { id: true, name: true, domain: true } },
            },
        });
        if (!audit)
            throw new NotFoundException('Audit not found');
        const severityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, INFO: 4 };
        audit.issues.sort((left, right) => severityOrder[left.severity] - severityOrder[right.severity]);
        return audit;
    }
    async updateIssueStatus(userId, auditId, issueId, status) {
        const issue = await this.prisma.auditIssue.findFirst({
            where: { id: issueId, auditId, audit: { project: { userId } } },
            select: { id: true },
        });
        if (!issue)
            throw new NotFoundException('Issue not found');
        return this.prisma.auditIssue.update({
            where: { id: issueId },
            data: { status },
        });
    }
};
AuditsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        AuditQueueService,
        PlanService])
], AuditsService);
export { AuditsService };
//# sourceMappingURL=audits.service.js.map