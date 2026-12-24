import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { BillingService } from './billing.service.js';
import { BillingWebhookDto } from './dto/billing-webhook.dto.js';
import { CheckoutDto } from './dto/checkout.dto.js';
import { MockPayDto } from './dto/mock-pay.dto.js';
export declare class BillingController {
    private readonly billing;
    constructor(billing: BillingService);
    overview(request: AuthenticatedRequest): Promise<{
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
        plan: import("../generated/prisma/enums.js").PlanTier;
        subscriptionStatus: string;
        subscriptionEndsAt: Date | null;
        limits: typeof import("./plan-catalog.js").PLAN_CATALOG[import("../generated/prisma/enums.js").PlanTier];
    }>;
    checkout(request: AuthenticatedRequest, input: CheckoutDto): Promise<{
        checkoutId: string;
        plan: import("../generated/prisma/enums.js").PlanTier;
        expiresAt: Date;
        provider: string;
        mockPayment: boolean;
    }>;
    mockPay(request: AuthenticatedRequest, input: MockPayDto): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
    cancel(request: AuthenticatedRequest): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
    webhook(event: BillingWebhookDto, signature?: string): Promise<{
        success: boolean;
        duplicate: boolean;
    }>;
}
