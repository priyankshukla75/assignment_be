import type { BillingProvider, BillingWebhookEvent } from './billing-provider.js';
export declare class MockBillingProvider implements BillingProvider {
    readonly name = "mock";
    private readonly environment;
    private readonly secret;
    createEvent(event: Omit<BillingWebhookEvent, 'id'>): BillingWebhookEvent;
    signEvent(event: BillingWebhookEvent): string;
    verifyEvent(event: BillingWebhookEvent, signature: string): boolean;
}
