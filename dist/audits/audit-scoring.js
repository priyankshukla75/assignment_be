import { IssueSeverity } from '../generated/prisma/client.js';
const CATEGORIES = [
    'SEO',
    'PERFORMANCE',
    'ACCESSIBILITY',
    'SECURITY',
    'TECHNICAL',
];
const DEDUCTIONS = {
    [IssueSeverity.CRITICAL]: 25,
    [IssueSeverity.HIGH]: 15,
    [IssueSeverity.MEDIUM]: 8,
    [IssueSeverity.LOW]: 3,
    [IssueSeverity.INFO]: 1,
};
export function scoreAudit(findings) {
    const categories = Object.fromEntries(CATEGORIES.map((category) => [
        category,
        Math.max(0, 100 -
            findings
                .filter((finding) => finding.category === category)
                .reduce((score, finding) => score + DEDUCTIONS[finding.severity], 0)),
    ]));
    const overallScore = Math.round(Object.values(categories).reduce((total, score) => total + score, 0) /
        CATEGORIES.length);
    return {
        overallScore,
        scoreBreakdown: {
            categories,
            deductions: DEDUCTIONS,
            methodology: 'Start each category at 100; subtract severity-weighted points and clamp at zero.',
        },
    };
}
//# sourceMappingURL=audit-scoring.js.map