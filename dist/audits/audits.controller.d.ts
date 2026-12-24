import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { UpdateIssueStatusDto } from './dto/update-issue-status.dto.js';
import { AuditsService } from './audits.service.js';
export declare class AuditsController {
    private readonly audits;
    constructor(audits: AuditsService);
    start(request: AuthenticatedRequest, projectId: string): Promise<{
        error: string | null;
        id: string;
        createdAt: Date;
        status: import("../generated/prisma/enums.js").AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        attempts: number;
        priority: number;
        availableAt: Date;
        idempotencyKey: string | null;
        startedAt: Date | null;
    }>;
    listForProject(request: AuthenticatedRequest, projectId: string): Promise<({
        _count: {
            pages: number;
            issues: number;
        };
    } & {
        error: string | null;
        id: string;
        createdAt: Date;
        status: import("../generated/prisma/enums.js").AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        attempts: number;
        priority: number;
        availableAt: Date;
        idempotencyKey: string | null;
        startedAt: Date | null;
    })[]>;
    get(request: AuthenticatedRequest, auditId: string): Promise<{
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
            h2Count: number;
            internalLinkCount: number;
            responseTimeMs: number | null;
            htmlBytes: number | null;
            hasStructuredData: boolean;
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
        status: import("../generated/prisma/enums.js").AuditStatus;
        completedAt: Date | null;
        projectId: string;
        overallScore: number | null;
        scoreBreakdown: import("@prisma/client/runtime/client").JsonValue | null;
        performanceAnalysis: import("@prisma/client/runtime/client").JsonValue | null;
        attempts: number;
        priority: number;
        availableAt: Date;
        idempotencyKey: string | null;
        startedAt: Date | null;
    }>;
    updateIssueStatus(request: AuthenticatedRequest, auditId: string, issueId: string, input: UpdateIssueStatusDto): Promise<{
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
}
