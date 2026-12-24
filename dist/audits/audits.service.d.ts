import { AuditStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import { SafeWebsiteFetcher } from './safe-website-fetcher.js';
export declare class AuditsService {
    private readonly prisma;
    private readonly fetcher;
    private readonly performanceAnalysis;
    private readonly logger;
    constructor(prisma: PrismaService, fetcher: SafeWebsiteFetcher, performanceAnalysis: PerformanceAnalysisService);
    start(userId: string, projectId: string): Promise<{
        error: string | null;
        id: string;
        createdAt: Date;
        status: AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        startedAt: Date | null;
    }>;
    listForProject(userId: string, projectId: string): Promise<({
        _count: {
            pages: number;
            issues: number;
        };
    } & {
        error: string | null;
        id: string;
        createdAt: Date;
        status: AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        startedAt: Date | null;
    })[]>;
    get(userId: string, auditId: string): Promise<{
        project: {
            id: string;
            name: string;
            domain: string;
        };
        pages: {
            url: string;
            id: string;
            createdAt: Date;
            auditId: string;
            statusCode: number | null;
            title: string | null;
            description: string | null;
            canonical: string | null;
            h1Count: number;
        }[];
        issues: {
            id: string;
            createdAt: Date;
            status: import("../generated/prisma/enums.js").IssueStatus;
            auditId: string;
            title: string;
            description: string;
            pageId: string | null;
            category: string;
            code: string;
            severity: import("../generated/prisma/enums.js").IssueSeverity;
            actualValue: string | null;
            expectedValue: string | null;
            evidence: import("@prisma/client/runtime/client").JsonValue | null;
            recommendation: string | null;
            affectedUrl: string;
            source: string;
        }[];
    } & {
        error: string | null;
        id: string;
        createdAt: Date;
        status: AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        startedAt: Date | null;
    }>;
    updateIssueStatus(userId: string, auditId: string, issueId: string, status: 'OPEN' | 'IN_PROGRESS' | 'FIXED' | 'IGNORED'): Promise<{
        id: string;
        createdAt: Date;
        status: import("../generated/prisma/enums.js").IssueStatus;
        auditId: string;
        title: string;
        description: string;
        pageId: string | null;
        category: string;
        code: string;
        severity: import("../generated/prisma/enums.js").IssueSeverity;
        actualValue: string | null;
        expectedValue: string | null;
        evidence: import("@prisma/client/runtime/client").JsonValue | null;
        recommendation: string | null;
        affectedUrl: string;
        source: string;
    }>;
    private run;
}
