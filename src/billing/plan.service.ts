import { Injectable, NotFoundException } from '@nestjs/common';
import { PlanTier } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { PLAN_CATALOG, type PlanSnapshot } from './plan-catalog.js';

@Injectable()
export class PlanService {
  constructor(private readonly prisma: PrismaService) {}

  async getSnapshot(userId: string): Promise<PlanSnapshot> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId, disabled: false },
      select: {
        plan: true,
        subscriptionStatus: true,
        subscriptionEndsAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    const withinSubscriptionPeriod =
      user.subscriptionEndsAt !== null &&
      user.subscriptionEndsAt > new Date();
    const withinCancelledPeriod =
      user.subscriptionStatus === 'CANCELLED' &&
      withinSubscriptionPeriod;
    const isPaidPlanActive =
      user.plan !== PlanTier.FREE &&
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
}
