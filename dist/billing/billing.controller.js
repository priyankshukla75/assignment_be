var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Headers, Post, Req, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SessionGuard } from '../auth/session.guard.js';
import { BillingService } from './billing.service.js';
import { BillingWebhookDto } from './dto/billing-webhook.dto.js';
import { CheckoutDto } from './dto/checkout.dto.js';
import { MockPayDto } from './dto/mock-pay.dto.js';
let BillingController = class BillingController {
    billing;
    constructor(billing) {
        this.billing = billing;
    }
    overview(request) {
        return this.billing.overview(request.userId);
    }
    checkout(request, input) {
        return this.billing.createCheckout(request.userId, input.plan);
    }
    mockPay(request, input) {
        return this.billing.payMockCheckout(request.userId, input.checkoutId);
    }
    cancel(request) {
        return this.billing.cancel(request.userId);
    }
    webhook(event, signature) {
        return this.billing.processWebhook(event, signature);
    }
};
__decorate([
    Get(),
    UseGuards(SessionGuard),
    ApiCookieAuth('siteaudit_session'),
    ApiOperation({ summary: 'Get current plan and limits' }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "overview", null);
__decorate([
    Post('checkout'),
    UseGuards(SessionGuard),
    ApiCookieAuth('siteaudit_session'),
    ApiOperation({ summary: 'Create a mock test-mode checkout' }),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CheckoutDto]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "checkout", null);
__decorate([
    Post('mock/pay'),
    UseGuards(SessionGuard),
    ApiCookieAuth('siteaudit_session'),
    ApiOperation({ summary: 'Complete a mock payment in development' }),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, MockPayDto]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "mockPay", null);
__decorate([
    Post('cancel'),
    UseGuards(SessionGuard),
    ApiCookieAuth('siteaudit_session'),
    ApiOperation({ summary: 'Cancel the current mock subscription' }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "cancel", null);
__decorate([
    Post('webhook/mock'),
    ApiOperation({ summary: 'Receive a signed mock billing webhook' }),
    __param(0, Body()),
    __param(1, Headers('x-billing-signature')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BillingWebhookDto, String]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "webhook", null);
BillingController = __decorate([
    ApiTags('billing'),
    Controller('billing'),
    __metadata("design:paramtypes", [BillingService])
], BillingController);
export { BillingController };
//# sourceMappingURL=billing.controller.js.map