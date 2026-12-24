var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuditsService_1;
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { analyzeHomepage, extractHomepageMetadata, } from './homepage-analyzer.js';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import { SafeWebsiteFetcher } from './safe-website-fetcher.js';
let AuditsService = AuditsService_1 = class AuditsService {
    prisma;
    fetcher;
    performanceAnalysis;
    logger = new Logger(AuditsService_1.name);
    constructor(prisma, fetcher, performanceAnalysis) {
        this.prisma = prisma;
        this.fetcher = fetcher;
        this.performanceAnalysis = performanceAnalysis;
    }
    async start(userId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        const audit = await this.prisma.audit.create({
            data: { projectId, status: AuditStatus.RUNNING, startedAt: new Date() },
        });
        setImmediate(() => {
            void this.run(audit.id, project.domain).catch((error) => {
                this.logger.error(`Audit ${audit.id} failure could not be persisted`, error instanceof Error ? error.stack : undefined);
            });
        });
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
    async run(auditId, projectUrl) {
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
            const performanceAnalysis = await this.performanceAnalysis.analyze(response, findings);
            await this.prisma.audit.update({
                where: { id: auditId },
                data: {
                    status: AuditStatus.COMPLETED,
                    completedAt: new Date(),
                    performanceAnalysis,
                },
            });
        }
        catch (error) {
            this.logger.error(`Audit ${auditId} could not be completed`, error instanceof Error ? error.stack : undefined);
            await this.prisma.audit.update({
                where: { id: auditId },
                data: {
                    status: AuditStatus.FAILED,
                    completedAt: new Date(),
                    error: 'The website could not be analyzed. Verify its public HTTP or HTTPS address.',
                },
            });
        }
    }
};
AuditsService = AuditsService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        SafeWebsiteFetcher,
        PerformanceAnalysisService])
], AuditsService);
export { AuditsService };
//# sourceMappingURL=audits.service.js.map