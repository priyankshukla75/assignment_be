var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { AuditStatus, IssueSeverity, Prisma, } from '../generated/prisma/client.js';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import { SafeWebsiteFetcher } from './safe-website-fetcher.js';
import { analyzeHomepage, analyzeSiteFiles, extractPageAuditMetadata, } from './homepage-analyzer.js';
import { isPathAllowedByRobots } from './robots-parser.js';
import { scoreAudit } from './audit-scoring.js';
export class PermanentAuditError extends Error {
}
let AuditProcessorService = class AuditProcessorService {
    prisma;
    fetcher;
    performanceAnalysis;
    plans;
    constructor(prisma, fetcher, performanceAnalysis, plans) {
        this.prisma = prisma;
        this.fetcher = fetcher;
        this.performanceAnalysis = performanceAnalysis;
        this.plans = plans;
    }
    async run(auditId) {
        const audit = await this.prisma.audit.findUnique({
            where: { id: auditId },
            include: {
                project: {
                    select: { id: true, userId: true, domain: true },
                },
            },
        });
        if (!audit)
            throw new PermanentAuditError('Audit record was not found.');
        if (audit.status === AuditStatus.COMPLETED ||
            audit.status === AuditStatus.CANCELLED) {
            return;
        }
        const projectUrl = new URL(audit.project.domain);
        const robotsUrl = new URL('/robots.txt', projectUrl);
        let robotsResponse;
        try {
            robotsResponse = await this.fetcher.fetchHomepage(robotsUrl.toString());
        }
        catch {
            robotsResponse = null;
        }
        if (robotsResponse &&
            robotsResponse.statusCode >= 200 &&
            robotsResponse.statusCode < 300 &&
            !isPathAllowedByRobots(robotsResponse.body, `${projectUrl.pathname}${projectUrl.search}` || '/')) {
            throw new PermanentAuditError('The website robots.txt file disallows the audit crawler.');
        }
        const homepage = await this.fetcher.fetchHomepage(audit.project.domain);
        if (homepage.statusCode === 401 || homepage.statusCode === 403) {
            throw new PermanentAuditError(`The website blocked the audit crawler with HTTP ${homepage.statusCode}.`);
        }
        if (homepage.statusCode === 404 || homepage.statusCode >= 500) {
            throw new Error(`Homepage returned HTTP ${homepage.statusCode}.`);
        }
        const homepageMetadata = extractPageAuditMetadata(homepage.body, homepage.finalUrl);
        const sitemapUrl = new URL('/sitemap.xml', projectUrl);
        let sitemapResponse;
        try {
            sitemapResponse = await this.fetcher.fetchHomepage(sitemapUrl.toString());
        }
        catch {
            sitemapResponse = null;
        }
        const pages = [{ response: homepage, metadata: homepageMetadata }];
        const links = homepageMetadata.internalLinks
            .filter((url) => isPathAllowedByRobots(robotsResponse?.body ?? '', new URL(url).pathname))
            .slice(0, 5);
        const crawlFindings = [];
        for (const url of links) {
            try {
                const response = await this.fetcher.fetchHomepage(url);
                if (response.statusCode === 401 || response.statusCode === 403) {
                    crawlFindings.push(this.crawlFailureFinding(url, response.statusCode));
                    continue;
                }
                pages.push({
                    response,
                    metadata: extractPageAuditMetadata(response.body, response.finalUrl),
                });
            }
            catch {
                crawlFindings.push(this.crawlFailureFinding(url, null));
            }
        }
        const findings = [
            ...pages.flatMap(({ response }) => analyzeHomepage(response).map((finding) => ({
                ...finding,
                affectedUrl: response.finalUrl,
            }))),
            ...crawlFindings.map((finding) => ({
                ...finding,
                affectedUrl: finding.actualValue ?? homepage.finalUrl,
            })),
            ...analyzeSiteFiles(projectUrl.toString(), robotsResponse?.statusCode ?? null, sitemapResponse?.statusCode ?? null).map((finding) => ({
                ...finding,
                affectedUrl: projectUrl.toString(),
            })),
        ];
        const pageRows = [];
        for (const { response, metadata } of pages) {
            const page = await this.prisma.crawledPage.upsert({
                where: {
                    auditId_url: { auditId, url: response.finalUrl },
                },
                update: {
                    statusCode: response.statusCode,
                    title: metadata.title,
                    description: metadata.description,
                    canonical: metadata.canonical,
                    h1Count: metadata.h1Count,
                    h2Count: metadata.h2Count,
                    internalLinkCount: metadata.internalLinks.length,
                    responseTimeMs: response.responseTimeMs,
                    htmlBytes: response.htmlBytes,
                    hasStructuredData: metadata.hasStructuredData,
                },
                create: {
                    auditId,
                    url: response.finalUrl,
                    statusCode: response.statusCode,
                    title: metadata.title,
                    description: metadata.description,
                    canonical: metadata.canonical,
                    h1Count: metadata.h1Count,
                    h2Count: metadata.h2Count,
                    internalLinkCount: metadata.internalLinks.length,
                    responseTimeMs: response.responseTimeMs,
                    htmlBytes: response.htmlBytes,
                    hasStructuredData: metadata.hasStructuredData,
                },
                select: { id: true, url: true },
            });
            pageRows.push(page);
        }
        const homepagePageId = pageRows.find((page) => page.url === homepage.finalUrl)?.id;
        const issues = findings.map((finding) => {
            const page = pageRows.find((pageRow) => pageRow.url === finding.affectedUrl);
            return {
                auditId,
                pageId: page?.id ?? homepagePageId,
                category: finding.category,
                code: finding.code,
                title: finding.title,
                description: finding.description,
                severity: finding.severity,
                actualValue: finding.actualValue,
                expectedValue: finding.expectedValue,
                evidence: finding.evidence,
                recommendation: finding.recommendation,
                affectedUrl: finding.affectedUrl,
                source: 'rule-based',
            };
        });
        if (issues.length > 0) {
            await this.prisma.auditIssue.createMany({
                data: issues,
                skipDuplicates: true,
            });
        }
        const plan = await this.plans.getSnapshot(audit.project.userId);
        const performanceAnalysis = plan.limits.aiSuggestions
            ? await this.performanceAnalysis.analyze(homepage, findings.filter((finding) => finding.affectedUrl === homepage.finalUrl))
            : null;
        const scored = scoreAudit(findings);
        const scoreBreakdown = scored.scoreBreakdown;
        await this.prisma.audit.update({
            where: { id: auditId },
            data: {
                status: AuditStatus.COMPLETED,
                completedAt: new Date(),
                overallScore: scored.overallScore,
                scoreBreakdown,
                performanceAnalysis: performanceAnalysis ??
                    Prisma.JsonNull,
                error: null,
            },
        });
    }
    crawlFailureFinding(url, statusCode) {
        return {
            category: 'TECHNICAL',
            code: 'INTERNAL_PAGE_UNAVAILABLE',
            title: 'An internal page could not be crawled',
            description: 'An internal page linked from the homepage could not be fetched during this audit.',
            severity: IssueSeverity.MEDIUM,
            actualValue: url,
            expectedValue: statusCode === null ? 'A reachable page' : 'HTTP 2xx',
            recommendation: 'Verify the page is publicly reachable and does not block the audit crawler.',
            evidence: {
                statusCode,
                reason: statusCode === null ? 'request failed' : `HTTP ${statusCode}`,
            },
        };
    }
};
AuditProcessorService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        SafeWebsiteFetcher,
        PerformanceAnalysisService,
        PlanService])
], AuditProcessorService);
export { AuditProcessorService };
//# sourceMappingURL=audit-processor.service.js.map