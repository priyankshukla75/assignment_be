import type { Finding } from './homepage-analyzer.js';
import type { WebsiteResponse } from './safe-website-fetcher.js';
import type { MappedLighthouseReport } from '../lighthouse/utils/lighthouse-mapper.js';
type PerformanceMetrics = {
    responseTimeMs: number;
    htmlBytes: number;
};
export type PerformanceAnalysis = (PerformanceMetrics & {
    status: 'complete';
    summary: string;
    recommendations: string[];
    model: string;
}) | (PerformanceMetrics & {
    status: 'not_configured' | 'failed';
    message: string;
});
export declare class PerformanceAnalysisService {
    private readonly logger;
    private readonly environment;
    analyze(response: WebsiteResponse, findings: Finding[]): Promise<PerformanceAnalysis>;
    analyzeLighthouse(report: MappedLighthouseReport): Promise<{
        model: string;
        summary: string;
        recommendations: string[];
    } | null>;
    private requestConfiguredAnalysis;
    private apiKey;
}
export {};
