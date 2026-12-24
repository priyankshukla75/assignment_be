export declare class BillingWebhookDto {
    id: string;
    type: 'payment_succeeded' | 'plan_changed' | 'subscription_cancelled' | 'payment_failed';
    userId: string;
    checkoutId?: string;
    plan?: 'FREE' | 'PRO' | 'BUSINESS';
}
