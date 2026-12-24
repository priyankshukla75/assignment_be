var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PlanTier } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { PLAN_CATALOG } from './plan-catalog.js';
let PlanService = class PlanService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSnapshot(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId, disabled: false },
            select: {
                plan: true,
                subscriptionStatus: true,
                subscriptionEndsAt: true,
            },
        });
        if (!user)
            throw new NotFoundException('User not found');
        const withinSubscriptionPeriod = user.subscriptionEndsAt !== null &&
            user.subscriptionEndsAt > new Date();
        const withinCancelledPeriod = user.subscriptionStatus === 'CANCELLED' &&
            withinSubscriptionPeriod;
        const isPaidPlanActive = user.plan !== PlanTier.FREE &&
            ((user.subscriptionStatus === 'ACTIVE' &&
                (user.subscriptionEndsAt === null || withinSubscriptionPeriod)) ||
                withinCancelledPeriod);
        const plan = isPaidPlanActive ? user.plan : PlanTier.FREE;
        return {
            plan,
            subscriptionStatus: user.subscriptionStatus,
            subscriptionEndsAt: user.subscriptionEndsAt,
            limits: PLAN_CATALOG[plan],
        };
    }
};
PlanService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], PlanService);
export { PlanService };
//# sourceMappingURL=plan.service.js.map