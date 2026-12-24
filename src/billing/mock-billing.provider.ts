import { Injectable } from '@nestjs/common';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { loadEnvironment } from '../config/environment.js';
import type {
  BillingProvider,
  BillingWebhookEvent,
} from './billing-provider.js';

@Injectable()
export class MockBillingProvider implements BillingProvider {
  readonly name = 'mock';
  private readonly environment = loadEnvironment();
  private readonly secret =
    this.environment.BILLING_WEBHOOK_SECRET || this.environment.AUTH_SECRET;

  createEvent(
    event: Omit<BillingWebhookEvent, 'id'>,
  ): BillingWebhookEvent {
    return { ...event, id: `mock_${randomUUID()}` };
  }

  signEvent(event: BillingWebhookEvent): string {
    return createHmac('sha256', this.secret)
      .update(JSON.stringify(event))
      .digest('hex');
  }

  verifyEvent(event: BillingWebhookEvent, signature: string): boolean {
    const expected = Buffer.from(this.signEvent(event), 'hex');
    let received: Buffer;
    try {
      received = Buffer.from(signature, 'hex');
    } catch {
      return false;
    }
    return (
      received.length === expected.length &&
      timingSafeEqual(received, expected)
    );
  }
}
