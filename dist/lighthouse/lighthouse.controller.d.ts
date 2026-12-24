import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { AnalyzeWebsiteDto } from './dto/analyze-website.dto.js';
import { LighthouseHistoryDto } from './dto/lighthouse-history.dto.js';
import { LighthouseService } from './lighthouse.service.js';
export declare class LighthouseController {
    private readonly lighthouse;
    constructor(lighthouse: LighthouseService);
    analyze(request: AuthenticatedRequest, input: AnalyzeWebsiteDto): Promise<{
        id: string;
        jobId: string;
        url: string;
        device: string;
        status: string;
        progress: number;
        scores: {
            performance: number | null;
            accessibility: number | null;
            bestPractices: number | null;
            seo: number | null;
        };
        metrics: import("@prisma/client/runtime/client").JsonValue;
        audits: import("@prisma/client/runtime/client").JsonValue;
        recommendations: import("@prisma/client/runtime/client").JsonValue;
        errorMessage: string | null;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }>;
    status(request: AuthenticatedRequest, jobId: string): Promise<{
        jobId: string;
        status: string;
        progress: number;
        errorMessage: string | null;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }>;
    result(request: AuthenticatedRequest, jobId: string): Promise<{
        id: string;
        jobId: string;
        url: string;
        device: string;
        status: string;
        progress: number;
        scores: {
            performance: number | null;
            accessibility: number | null;
            bestPractices: number | null;
            seo: number | null;
        };
        metrics: import("@prisma/client/runtime/client").JsonValue;
        audits: import("@prisma/client/runtime/client").JsonValue;
        recommendations: import("@prisma/client/runtime/client").JsonValue;
        errorMessage: string | null;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }>;
    history(request: AuthenticatedRequest, query: LighthouseHistoryDto): Promise<{
        items: {
            id: string;
            jobId: string;
            url: string;
            device: string;
            status: string;
            progress: number;
            scores: {
                performance: number | null;
                accessibility: number | null;
                bestPractices: number | null;
                seo: number | null;
            };
            metrics: import("@prisma/client/runtime/client").JsonValue;
            audits: import("@prisma/client/runtime/client").JsonValue;
            recommendations: import("@prisma/client/runtime/client").JsonValue;
            errorMessage: string | null;
            createdAt: Date;
            updatedAt: Date;
            completedAt: Date | null;
        }[];
        page: number;
        limit: number;
        total: number;
    }>;
}
