import { PlanTier } from '../generated/prisma/client.js';
export declare const PLAN_CATALOG: {
    readonly FREE: {
        readonly name: "Free";
        readonly maxWebsites: 1;
        readonly minimumIntervalMinutes: 1440;
        readonly aiSuggestions: false;
        readonly priority: 0;
    };
    readonly PRO: {
        readonly name: "Pro";
        readonly maxWebsites: 10;
        readonly minimumIntervalMinutes: 60;
        readonly aiSuggestions: true;
        readonly priority: 1;
    };
    readonly BUSINESS: {
        readonly name: "Business";
        readonly maxWebsites: null;
        readonly minimumIntervalMinutes: 15;
        readonly aiSuggestions: true;
        readonly priority: 2;
    };
};
export type PlanSnapshot = {
    plan: PlanTier;
    subscriptionStatus: string;
    subscriptionEndsAt: Date | null;
    limits: (typeof PLAN_CATALOG)[PlanTier];
};
