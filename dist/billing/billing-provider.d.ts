export type MockBillingEventType = 'payment_succeeded' | 'plan_changed' | 'subscription_cancelled' | 'payment_failed';
export type BillingWebhookEvent = {
    id: string;
    type: MockBillingEventType;
    userId: string;
    checkoutId?: string;
    plan?: 'FREE' | 'PRO' | 'BUSINESS';
};
export interface BillingProvider {
    readonly name: string;
    createEvent(event: Omit<BillingWebhookEvent, 'id'>): BillingWebhookEvent;
    signEvent(event: BillingWebhookEvent): string;
    verifyEvent(event: BillingWebhookEvent, signature: string): boolean;
}
export declare const BILLING_PROVIDER: unique symbol;
