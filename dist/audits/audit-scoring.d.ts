import { IssueSeverity } from '../generated/prisma/client.js';
import type { Finding } from './homepage-analyzer.js';
export declare function scoreAudit(findings: Finding[]): {
    overallScore: number;
    scoreBreakdown: {
        categories: {
            [k: string]: number;
        };
        deductions: Record<IssueSeverity, number>;
        methodology: string;
    };
};
