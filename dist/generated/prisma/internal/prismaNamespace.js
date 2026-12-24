import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    PasswordResetToken: 'PasswordResetToken',
    BillingCheckout: 'BillingCheckout',
    BillingEvent: 'BillingEvent',
    LighthouseAnalysis: 'LighthouseAnalysis',
    Session: 'Session',
    Project: 'Project',
    Audit: 'Audit',
    CrawledPage: 'CrawledPage',
    AuditIssue: 'AuditIssue',
    Recommendation: 'Recommendation',
    Report: 'Report'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    role: 'role',
    disabled: 'disabled',
    plan: 'plan',
    subscriptionStatus: 'subscriptionStatus',
    subscriptionEndsAt: 'subscriptionEndsAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const PasswordResetTokenScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    createdAt: 'createdAt'
};
export const BillingCheckoutScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    plan: 'plan',
    status: 'status',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt',
    paidAt: 'paidAt'
};
export const BillingEventScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    providerEventId: 'providerEventId',
    eventType: 'eventType',
    payload: 'payload',
    createdAt: 'createdAt'
};
export const LighthouseAnalysisScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    url: 'url',
    device: 'device',
    status: 'status',
    progress: 'progress',
    performanceScore: 'performanceScore',
    accessibilityScore: 'accessibilityScore',
    bestPracticesScore: 'bestPracticesScore',
    seoScore: 'seoScore',
    metrics: 'metrics',
    audits: 'audits',
    aiRecommendations: 'aiRecommendations',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    completedAt: 'completedAt'
};
export const SessionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    refreshTokenHash: 'refreshTokenHash',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
};
export const ProjectScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    domain: 'domain',
    scheduleEnabled: 'scheduleEnabled',
    auditIntervalMinutes: 'auditIntervalMinutes',
    nextScheduledAt: 'nextScheduledAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const AuditScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    status: 'status',
    overallScore: 'overallScore',
    scoreBreakdown: 'scoreBreakdown',
    performanceAnalysis: 'performanceAnalysis',
    error: 'error',
    attempts: 'attempts',
    priority: 'priority',
    availableAt: 'availableAt',
    idempotencyKey: 'idempotencyKey',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt'
};
export const CrawledPageScalarFieldEnum = {
    id: 'id',
    auditId: 'auditId',
    url: 'url',
    statusCode: 'statusCode',
    title: 'title',
    description: 'description',
    canonical: 'canonical',
    h1Count: 'h1Count',
    h2Count: 'h2Count',
    internalLinkCount: 'internalLinkCount',
    responseTimeMs: 'responseTimeMs',
    htmlBytes: 'htmlBytes',
    hasStructuredData: 'hasStructuredData',
    createdAt: 'createdAt'
};
export const AuditIssueScalarFieldEnum = {
    id: 'id',
    auditId: 'auditId',
    pageId: 'pageId',
    category: 'category',
    code: 'code',
    title: 'title',
    description: 'description',
    severity: 'severity',
    status: 'status',
    actualValue: 'actualValue',
    expectedValue: 'expectedValue',
    evidence: 'evidence',
    recommendation: 'recommendation',
    affectedUrl: 'affectedUrl',
    source: 'source',
    createdAt: 'createdAt'
};
export const RecommendationScalarFieldEnum = {
    id: 'id',
    auditId: 'auditId',
    title: 'title',
    content: 'content',
    source: 'source',
    createdAt: 'createdAt'
};
export const ReportScalarFieldEnum = {
    id: 'id',
    auditId: 'auditId',
    format: 'format',
    path: 'path',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const JsonNullValueInput = {
    JsonNull: JsonNull
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map