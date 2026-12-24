import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly PasswordResetToken: "PasswordResetToken";
    readonly BillingCheckout: "BillingCheckout";
    readonly BillingEvent: "BillingEvent";
    readonly LighthouseAnalysis: "LighthouseAnalysis";
    readonly Session: "Session";
    readonly Project: "Project";
    readonly Audit: "Audit";
    readonly CrawledPage: "CrawledPage";
    readonly AuditIssue: "AuditIssue";
    readonly Recommendation: "Recommendation";
    readonly Report: "Report";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly disabled: "disabled";
    readonly plan: "plan";
    readonly subscriptionStatus: "subscriptionStatus";
    readonly subscriptionEndsAt: "subscriptionEndsAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const PasswordResetTokenScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly usedAt: "usedAt";
    readonly createdAt: "createdAt";
};
export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum];
export declare const BillingCheckoutScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly plan: "plan";
    readonly status: "status";
    readonly expiresAt: "expiresAt";
    readonly createdAt: "createdAt";
    readonly paidAt: "paidAt";
};
export type BillingCheckoutScalarFieldEnum = (typeof BillingCheckoutScalarFieldEnum)[keyof typeof BillingCheckoutScalarFieldEnum];
export declare const BillingEventScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly providerEventId: "providerEventId";
    readonly eventType: "eventType";
    readonly payload: "payload";
    readonly createdAt: "createdAt";
};
export type BillingEventScalarFieldEnum = (typeof BillingEventScalarFieldEnum)[keyof typeof BillingEventScalarFieldEnum];
export declare const LighthouseAnalysisScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly url: "url";
    readonly device: "device";
    readonly status: "status";
    readonly progress: "progress";
    readonly performanceScore: "performanceScore";
    readonly accessibilityScore: "accessibilityScore";
    readonly bestPracticesScore: "bestPracticesScore";
    readonly seoScore: "seoScore";
    readonly metrics: "metrics";
    readonly audits: "audits";
    readonly aiRecommendations: "aiRecommendations";
    readonly errorMessage: "errorMessage";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly completedAt: "completedAt";
};
export type LighthouseAnalysisScalarFieldEnum = (typeof LighthouseAnalysisScalarFieldEnum)[keyof typeof LighthouseAnalysisScalarFieldEnum];
export declare const SessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly refreshTokenHash: "refreshTokenHash";
    readonly expiresAt: "expiresAt";
    readonly createdAt: "createdAt";
};
export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum];
export declare const ProjectScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly name: "name";
    readonly domain: "domain";
    readonly scheduleEnabled: "scheduleEnabled";
    readonly auditIntervalMinutes: "auditIntervalMinutes";
    readonly nextScheduledAt: "nextScheduledAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum];
export declare const AuditScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly status: "status";
    readonly overallScore: "overallScore";
    readonly scoreBreakdown: "scoreBreakdown";
    readonly performanceAnalysis: "performanceAnalysis";
    readonly error: "error";
    readonly attempts: "attempts";
    readonly priority: "priority";
    readonly availableAt: "availableAt";
    readonly idempotencyKey: "idempotencyKey";
    readonly startedAt: "startedAt";
    readonly completedAt: "completedAt";
    readonly createdAt: "createdAt";
};
export type AuditScalarFieldEnum = (typeof AuditScalarFieldEnum)[keyof typeof AuditScalarFieldEnum];
export declare const CrawledPageScalarFieldEnum: {
    readonly id: "id";
    readonly auditId: "auditId";
    readonly url: "url";
    readonly statusCode: "statusCode";
    readonly title: "title";
    readonly description: "description";
    readonly canonical: "canonical";
    readonly h1Count: "h1Count";
    readonly h2Count: "h2Count";
    readonly internalLinkCount: "internalLinkCount";
    readonly responseTimeMs: "responseTimeMs";
    readonly htmlBytes: "htmlBytes";
    readonly hasStructuredData: "hasStructuredData";
    readonly createdAt: "createdAt";
};
export type CrawledPageScalarFieldEnum = (typeof CrawledPageScalarFieldEnum)[keyof typeof CrawledPageScalarFieldEnum];
export declare const AuditIssueScalarFieldEnum: {
    readonly id: "id";
    readonly auditId: "auditId";
    readonly pageId: "pageId";
    readonly category: "category";
    readonly code: "code";
    readonly title: "title";
    readonly description: "description";
    readonly severity: "severity";
    readonly status: "status";
    readonly actualValue: "actualValue";
    readonly expectedValue: "expectedValue";
    readonly evidence: "evidence";
    readonly recommendation: "recommendation";
    readonly affectedUrl: "affectedUrl";
    readonly source: "source";
    readonly createdAt: "createdAt";
};
export type AuditIssueScalarFieldEnum = (typeof AuditIssueScalarFieldEnum)[keyof typeof AuditIssueScalarFieldEnum];
export declare const RecommendationScalarFieldEnum: {
    readonly id: "id";
    readonly auditId: "auditId";
    readonly title: "title";
    readonly content: "content";
    readonly source: "source";
    readonly createdAt: "createdAt";
};
export type RecommendationScalarFieldEnum = (typeof RecommendationScalarFieldEnum)[keyof typeof RecommendationScalarFieldEnum];
export declare const ReportScalarFieldEnum: {
    readonly id: "id";
    readonly auditId: "auditId";
    readonly format: "format";
    readonly path: "path";
    readonly createdAt: "createdAt";
};
export type ReportScalarFieldEnum = (typeof ReportScalarFieldEnum)[keyof typeof ReportScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
