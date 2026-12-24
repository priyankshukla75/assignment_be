import { IssueSeverity } from '../generated/prisma/client.js';
import { describe, expect, it } from 'vitest';
import { scoreAudit } from './audit-scoring.js';
import type { Finding } from './homepage-analyzer.js';

function finding(category: string, severity: IssueSeverity): Finding {
  return {
    category,
    code: 'TEST',
    title: 'Test finding',
    description: 'Test evidence',
    severity,
    actualValue: null,
    expectedValue: null,
    recommendation: 'Fix the test finding.',
    evidence: {},
  };
}

describe('audit score calculation', () => {
  it('starts clean categories at 100 and applies severity deductions', () => {
    const result = scoreAudit([
      finding('SEO', IssueSeverity.HIGH),
      finding('SEO', IssueSeverity.LOW),
    ]);

    expect(result.scoreBreakdown.categories.SEO).toBe(82);
    expect(result.scoreBreakdown.categories.PERFORMANCE).toBe(100);
    expect(result.overallScore).toBe(96);
  });
});
