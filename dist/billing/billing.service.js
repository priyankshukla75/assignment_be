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
import { BadRequestException, Inject, Injectable, UnauthorizedException, } from '@nestjs/common';
import { BillingCheckoutStatus, PlanTier, SubscriptionStatus, } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { BILLING_PROVIDER } from './billing-provider.js';
import { PLAN_CATALOG } from './plan-catalog.js';
import { PlanService } from './plan.service.js';
const CHECKOUT_LIFETIME_MS = 15 * 60 * 1000;
const BILLING_PERIOD_MS = 30 * 24 * 60 * 60 * 1000;
let BillingService = class BillingService {
    prisma;
    plans;
    provider;
    constructor(prisma, plans, provider) {
        this.prisma = prisma;
        this.plans = plans;
        this.provider = provider;
    }
    async overview(userId) {
        const snapshot = await this.plans.getSnapshot(userId);
        return {
            ...snapshot,
            catalog: PLAN_CATALOG,
            billingProvider: this.provider.name,
        };
    }
    async createCheckout(userId, plan) {
        const checkout = await this.prisma.billingCheckout.create({
            data: {
                userId,
                plan,
                expiresAt: new Date(Date.now() + CHECKOUT_LIFETIME_MS),
            },
        });
        return {
            checkoutId: checkout.id,
            plan: checkout.plan,
            expiresAt: checkout.expiresAt,
            provider: this.provider.name,
            mockPayment: true,
        };
    }
    async payMockCheckout(userId, checkoutId) {
        const checkout = await this.prisma.billingCheckout.findFirst({
            where: {
                id: checkoutId,
                userId,
                status: BillingCheckoutStatus.PENDING,
                expiresAt: { gt: new Date() },
            },
            select: { id: true, plan: true },
        });
        if (!checkout) {
            throw new BadRequestException('Checkout is missing, expired, or already paid.');
        }
        const current = await this.plans.getSnapshot(userId);
        const event = this.provider.createEvent({
            type: current.plan === PlanTier.FREE ? 'payment_succeeded' : 'plan_changed',
            userId,
            checkoutId: checkout.id,
            plan: checkout.plan,
        });
        return this.processWebhook(event, this.provider.signEvent(event));
    }
    async cancel(userId) {
        const event = this.provider.createEvent({
            type: 'subscription_cancelled',
            userId,
        });
        return this.processWebhook(event, this.provider.signEvent(event));
    }
    async processWebhook(event, signature) {
        if (!signature || !this.provider.verifyEvent(event, signature)) {
            throw new UnauthorizedException('Billing webhook signature is invalid.');
        }
        if (!Object.values(PlanTier).includes(event.plan) && event.plan) {
            throw new BadRequestException('Billing event contains an unsupported plan.');
        }
        const outcome = await this.prisma.$transaction(async (transaction) => {
            const previous = await transaction.billingEvent.findUnique({
                where: { providerEventId: event.id },
                select: { id: true },
            });
            if (previous)
                return { duplicate: true, plan: undefined };
            const now = new Date();
            let updatedPlan;
            if (event.type === 'payment_succeeded' ||
                event.type === 'plan_changed') {
                if (!event.checkoutId || !event.plan || event.plan === 'FREE') {
                    throw new BadRequestException('Billing event is missing its checkout plan.');
                }
                const checkout = await transaction.billingCheckout.findFirst({
                    where: {
                        id: event.checkoutId,
                        userId: event.userId,
                        status: BillingCheckoutStatus.PENDING,
                        expiresAt: { gt: now },
                    },
                });
                if (!checkout || checkout.plan !== event.plan) {
                    throw new BadRequestException('Checkout is invalid or expired.');
                }
                const markedPaid = await transaction.billingCheckout.updateMany({
                    where: {
                        id: checkout.id,
                        userId: event.userId,
                        status: BillingCheckoutStatus.PENDING,
                    },
                    data: { status: BillingCheckoutStatus.PAID, paidAt: now },
                });
                if (markedPaid.count !== 1) {
                    throw new BadRequestException('Checkout has already been processed.');
                }
                updatedPlan = event.plan;
                await transaction.user.update({
                    where: { id: event.userId, disabled: false },
                    data: {
                        plan: updatedPlan,
                        subscriptionStatus: SubscriptionStatus.ACTIVE,
                        subscriptionEndsAt: new Date(now.getTime() + BILLING_PERIOD_MS),
                    },
                });
            }
            else if (event.type === 'subscription_cancelled') {
                await transaction.user.update({
                    where: { id: event.userId },
                    data: { subscriptionStatus: SubscriptionStatus.CANCELLED },
                });
            }
            else if (event.type === 'payment_failed') {
                await transaction.user.update({
                    where: { id: event.userId },
                    data: { subscriptionStatus: SubscriptionStatus.PAST_DUE },
                });
            }
            const payload = {
                id: event.id,
                type: event.type,
                userId: event.userId,
                ...(event.checkoutId ? { checkoutId: event.checkoutId } : {}),
                ...(event.plan ? { plan: event.plan } : {}),
            };
            await transaction.billingEvent.create({
                data: {
                    userId: event.userId,
                    providerEventId: event.id,
                    eventType: event.type,
                    payload,
                },
            });
            return { duplicate: false, plan: updatedPlan };
        });
        if (!outcome.duplicate) {
            const snapshot = await this.plans.getSnapshot(event.userId);
            await this.applyPlanCapacity(event.userId, snapshot.plan);
        }
        return { success: true, duplicate: outcome.duplicate };
    }
    async applyPlanCapacity(userId, plan) {
        const limits = PLAN_CATALOG[plan];
        const projects = await this.prisma.project.findMany({
            where: { userId },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
            select: {
                id: true,
                auditIntervalMinutes: true,
                nextScheduledAt: true,
            },
        });
        const allowed = limits.maxWebsites ?? projects.length;
        await this.prisma.$transaction(projects.map((project, index) => {
            const scheduleEnabled = index < allowed;
            const auditIntervalMinutes = Math.max(project.auditIntervalMinutes, limits.minimumIntervalMinutes);
            return this.prisma.project.update({
                where: { id: project.id },
                data: {
                    scheduleEnabled,
                    auditIntervalMinutes,
                    nextScheduledAt: scheduleEnabled
                        ? (project.nextScheduledAt ?? new Date())
                        : null,
                },
            });
        }));
    }
};
BillingService = __decorate([
    Injectable(),
    __param(2, Inject(BILLING_PROVIDER)),
    __metadata("design:paramtypes", [PrismaService,
        PlanService, Object])
], BillingService);
export { BillingService };
//# sourceMappingURL=billing.service.js.map