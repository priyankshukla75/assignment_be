import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import { SafeWebsiteFetcher } from './safe-website-fetcher.js';
export declare class PermanentAuditError extends Error {
}
export declare class AuditProcessorService {
    private readonly prisma;
    private readonly fetcher;
    private readonly performanceAnalysis;
    private readonly plans;
    constructor(prisma: PrismaService, fetcher: SafeWebsiteFetcher, performanceAnalysis: PerformanceAnalysisService, plans: PlanService);
    run(auditId: string): Promise<void>;
    private crawlFailureFinding;
}
