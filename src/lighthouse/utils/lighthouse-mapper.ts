export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

export type MappedLighthouseReport = {
  scores: {
    performance: number | null;
    accessibility: number | null;
    bestPractices: number | null;
    seo: number | null;
  };
  metrics: {
    fcp: { value: number | null; displayValue: string | null };
    lcp: { value: number | null; displayValue: string | null };
    speedIndex: { value: number | null; displayValue: string | null };
    tbt: { value: number | null; displayValue: string | null };
    cls: { value: number | null; displayValue: string | null };
    tti: { value: number | null; displayValue: string | null };
    ttfb: { value: number | null; displayValue: string | null };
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
  categories: Record<string, { score: number | null } | undefined>;
  audits: Record<string, LighthouseAudit>;
};

function percentage(score: number | null | undefined): number | null {
  if (typeof score !== 'number' || !Number.isFinite(score)) return null;
  return Math.round(Math.max(0, Math.min(1, score)) * 100);
}

function metric(
  report: LighthouseReport,
  auditId: string,
): { value: number | null; displayValue: string | null } {
  const audit = report.audits[auditId];
  return {
    value:
      typeof audit?.numericValue === 'number' &&
      Number.isFinite(audit.numericValue)
        ? audit.numericValue
        : null,
    displayValue: audit?.displayValue ?? null,
  };
}

function limitJson(value: unknown, depth = 0): JsonValue {
  if (value === null || typeof value === 'boolean') return value;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string') return value.slice(0, 1000);
  if (depth >= 4) return null;
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => limitJson(item, depth + 1));
  }
  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .slice(0, 40)
        .map(([key, item]) => [
          key.slice(0, 120),
          limitJson(item, depth + 1),
        ]),
    );
  }
  return null;
}

export function mapLighthouseReport(
  report: LighthouseReport,
): MappedLighthouseReport {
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
      numericValue:
        typeof audit.numericValue === 'number' &&
        Number.isFinite(audit.numericValue)
          ? audit.numericValue
          : null,
      numericUnit: audit.numericUnit ?? null,
      details: limitJson(audit.details),
    })),
  };
}
