function percentage(score) {
    if (typeof score !== 'number' || !Number.isFinite(score))
        return null;
    return Math.round(Math.max(0, Math.min(1, score)) * 100);
}
function metric(report, auditId) {
    const audit = report.audits[auditId];
    return {
        value: typeof audit?.numericValue === 'number' &&
            Number.isFinite(audit.numericValue)
            ? audit.numericValue
            : null,
        displayValue: audit?.displayValue ?? null,
    };
}
function limitJson(value, depth = 0) {
    if (value === null || typeof value === 'boolean')
        return value;
    if (typeof value === 'number')
        return Number.isFinite(value) ? value : null;
    if (typeof value === 'string')
        return value.slice(0, 1000);
    if (depth >= 4)
        return null;
    if (Array.isArray(value)) {
        return value.slice(0, 20).map((item) => limitJson(item, depth + 1));
    }
    if (typeof value === 'object') {
        return Object.fromEntries(Object.entries(value)
            .slice(0, 40)
            .map(([key, item]) => [
            key.slice(0, 120),
            limitJson(item, depth + 1),
        ]));
    }
    return null;
}
export function mapLighthouseReport(report) {
    return {
        scores: {
            performance: percentage(report.categories.performance?.score),
            accessibility: percentage(report.categories.accessibility?.score),
            bestPractices: percentage(report.categories['best-practices']?.score),
            seo: percentage(report.categories.seo?.score),
        },
        metrics: {
            fcp: metric(report, 'first-contentful-paint'),
            lcp: metric(report, 'largest-contentful-paint'),
            speedIndex: metric(report, 'speed-index'),
            tbt: metric(report, 'total-blocking-time'),
            cls: metric(report, 'cumulative-layout-shift'),
            tti: metric(report, 'interactive'),
            ttfb: metric(report, 'server-response-time'),
        },
        audits: Object.values(report.audits).map((audit) => ({
            id: audit.id,
            title: audit.title,
            description: audit.description,
            score: percentage(audit.score),
            scoreDisplayMode: audit.scoreDisplayMode,
            displayValue: audit.displayValue ?? null,
            numericValue: typeof audit.numericValue === 'number' &&
                Number.isFinite(audit.numericValue)
                ? audit.numericValue
                : null,
            numericUnit: audit.numericUnit ?? null,
            details: limitJson(audit.details),
        })),
    };
}
//# sourceMappingURL=lighthouse-mapper.js.map