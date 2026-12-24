export declare const AuditStatus: {
    readonly QUEUED: "QUEUED";
    readonly RUNNING: "RUNNING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly CANCELLED: "CANCELLED";
};
export type AuditStatus = (typeof AuditStatus)[keyof typeof AuditStatus];
export declare const IssueSeverity: {
    readonly CRITICAL: "CRITICAL";
    readonly HIGH: "HIGH";
    readonly MEDIUM: "MEDIUM";
    readonly LOW: "LOW";
    readonly INFO: "INFO";
};
export type IssueSeverity = (typeof IssueSeverity)[keyof typeof IssueSeverity];
export declare const IssueStatus: {
    readonly OPEN: "OPEN";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly FIXED: "FIXED";
    readonly IGNORED: "IGNORED";
};
export type IssueStatus = (typeof IssueStatus)[keyof typeof IssueStatus];
export declare const LighthouseAnalysisStatus: {
    readonly PENDING: "PENDING";
    readonly PROCESSING: "PROCESSING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
};
export type LighthouseAnalysisStatus = (typeof LighthouseAnalysisStatus)[keyof typeof LighthouseAnalysisStatus];
export declare const LighthouseDevice: {
    readonly MOBILE: "MOBILE";
    readonly DESKTOP: "DESKTOP";
};
export type LighthouseDevice = (typeof LighthouseDevice)[keyof typeof LighthouseDevice];
