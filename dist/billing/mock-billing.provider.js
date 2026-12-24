var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { loadEnvironment } from '../config/environment.js';
let MockBillingProvider = class MockBillingProvider {
    name = 'mock';
    environment = loadEnvironment();
    secret = this.environment.BILLING_WEBHOOK_SECRET || this.environment.AUTH_SECRET;
    createEvent(event) {
        return { ...event, id: `mock_${randomUUID()}` };
    }
    signEvent(event) {
        return createHmac('sha256', this.secret)
            .update(JSON.stringify(event))
            .digest('hex');
    }
    verifyEvent(event, signature) {
        const expected = Buffer.from(this.signEvent(event), 'hex');
        let received;
        try {
            received = Buffer.from(signature, 'hex');
        }
        catch {
            return false;
        }
        return (received.length === expected.length &&
            timingSafeEqual(received, expected));
    }
};
MockBillingProvider = __decorate([
    Injectable()
], MockBillingProvider);
export { MockBillingProvider };
//# sourceMappingURL=mock-billing.provider.js.map