import { PrismaService } from '../database/prisma.service.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { LighthouseQueueService } from './lighthouse-queue.service.js';
import type { LighthouseHistoryDto } from './dto/lighthouse-history.dto.js';
import type { AnalyzeWebsiteDto } from './dto/analyze-website.dto.js';
export declare class LighthouseService {
    private readonly prisma;
    private readonly fetcher;
    private readonly queue;
    private readonly environment;
    constructor(prisma: PrismaService, fetcher: SafeWebsiteFetcher, queue: LighthouseQueueService);
    submit(userId: string, input: AnalyzeWebsiteDto): Promise<{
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
    status(userId: string, jobId: string): Promise<{
        jobId: string;
        status: string;
        progress: number;
        errorMessage: string | null;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }>;
    result(userId: string, analysisId: string): Promise<{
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
    history(userId: string, query: LighthouseHistoryDto): Promise<{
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
    private parseAndAuthorizeHost;
    private toResponse;
}
