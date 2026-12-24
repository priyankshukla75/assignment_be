export type JsonValue = null | boolean | number | string | JsonValue[] | {
    [key: string]: JsonValue;
};
export type MappedLighthouseReport = {
    scores: {
        performance: number | null;
        accessibility: number | null;
        bestPractices: number | null;
        seo: number | null;
    };
    metrics: {
        fcp: {
            value: number | null;
            displayValue: string | null;
        };
        lcp: {
            value: number | null;
            displayValue: string | null;
        };
        speedIndex: {
            value: number | null;
            displayValue: string | null;
        };
        tbt: {
            value: number | null;
            displayValue: string | null;
        };
        cls: {
            value: number | null;
            displayValue: string | null;
        };
        tti: {
            value: number | null;
            displayValue: string | null;
        };
        ttfb: {
            value: number | null;
            displayValue: string | null;
        };
    };
    audits: {
        id: string;
        title: string;
        description: string;
        score: number | null;
        scoreDisplayMode: string;
        displayValue: string | null;
        numericValue: number | null;
        numericUnit: string | null;
        details: JsonValue;
    }[];
};
type LighthouseAudit = {
    id: string;
    title: string;
    description: string;
    score: number | null;
    scoreDisplayMode: string;
    displayValue?: string;
    numericValue?: number;
    numericUnit?: string;
    details?: unknown;
};
type LighthouseReport = {
    categories: Record<string, {
        score: number | null;
    } | undefined>;
    audits: Record<string, LighthouseAudit>;
};
export declare function mapLighthouseReport(report: LighthouseReport): MappedLighthouseReport;
export {};
