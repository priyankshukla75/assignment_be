import { mapLighthouseReport } from './lighthouse-mapper.js';

describe('Lighthouse report mapping', () => {
  it('maps category scores and real audit metrics to percentages and values', () => {
    const report = {
      categories: {
        performance: { score: 0.92 },
        accessibility: { score: 0.96 },
        'best-practices': { score: 1 },
        seo: { score: 0.91 },
      },
      audits: {
        'first-contentful-paint': {
          id: 'first-contentful-paint',
          title: 'First Contentful Paint',
          description: 'Time to first paint.',
          score: 0.8,
          scoreDisplayMode: 'numeric',
          numericValue: 1200,
          numericUnit: 'millisecond',
          displayValue: '1.2 s',
          details: { type: 'opportunity', items: [{ url: 'https://example.com/a.js' }] },
        },
        'largest-contentful-paint': {
          id: 'largest-contentful-paint',
          title: 'Largest Contentful Paint',
          description: 'Time to largest paint.',
          score: null,
          scoreDisplayMode: 'informative',
          numericValue: null,
          numericUnit: 'millisecond',
        },
      },
    };

    const mapped = mapLighthouseReport(report);

    expect(mapped.scores).toEqual({
      performance: 92,
      accessibility: 96,
      bestPractices: 100,
      seo: 91,
    });
    expect(mapped.metrics.fcp).toEqual({
      value: 1200,
      displayValue: '1.2 s',
    });
    expect(mapped.metrics.lcp).toEqual({
      value: null,
      displayValue: null,
    });
    expect(mapped.audits[0].details).toMatchObject({
      type: 'opportunity',
      items: [{ url: 'https://example.com/a.js' }],
    });
  });
});
