import { IssueSeverity, Prisma } from '../generated/prisma/client.js';
import type { WebsiteResponse } from './safe-website-fetcher.js';
export type Finding = {
    category: string;
    code: string;
    title: string;
    description: string;
    severity: IssueSeverity;
    actualValue: string | null;
    expectedValue: string | null;
    recommendation: string;
    evidence: Prisma.InputJsonValue;
};
export declare function extractHomepageMetadata(html: string): {
    title: string | null;
    description: string | null;
    canonical: string | null;
    h1Count: number;
};
export declare function extractPageAuditMetadata(html: string, pageUrl: string): {
    title: string | null;
    description: string | null;
    canonical: string | null;
    h1Count: number;
    h2Count: number;
    internalLinks: string[];
    hasStructuredData: boolean;
};
export declare function analyzeHomepage(response: WebsiteResponse): Finding[];
export declare function analyzeSiteFiles(baseUrl: string, robotsStatus: number | null, sitemapStatus: number | null): Finding[];
