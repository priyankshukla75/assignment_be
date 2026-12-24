import { PlanTier } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import type { BillingProvider, BillingWebhookEvent } from './billing-provider.js';
import { PLAN_CATALOG } from './plan-catalog.js';
import { PlanService } from './plan.service.js';
export declare class BillingService {
    private readonly prisma;
    private readonly plans;
    private readonly provider;
    constructor(prisma: PrismaService, plans: PlanService, provider: BillingProvider);
    overview(userId: string): Promise<{
        catalog: {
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
        billingProvider: string;
        plan: PlanTier;
        subscriptionStatus: string;
        subscriptionEndsAt: Date | null;
        limits: (typeof PLAN_CATALOG)[PlanTier];
    }>;
    createCheckout(userId: string, plan: 'PRO' | 'BUSINESS'): Promise<{
        checkoutId: string;
        plan: PlanTier;
        expiresAt: Date;
        provider: string;
        mockPayment: boolean;
    }>;
    payMockCheckout(userId: string, checkoutId: string): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
    cancel(userId: string): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
    processWebhook(event: BillingWebhookEvent, signature: string | undefined): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
    private applyPlanCapacity;
}
