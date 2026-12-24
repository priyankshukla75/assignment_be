import { PlanTier } from '../generated/prisma/client.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../database/prisma.service.js';
import { PlanService } from './plan.service.js';

describe('PlanService', () => {
  const findUnique = vi.fn();
  let service: PlanService;

  beforeEach(() => {
    findUnique.mockReset();
    service = new PlanService({
      user: { findUnique },
    } as PrismaService);
  });

  it('uses the active paid tier while the subscription is in its period', async () => {
    findUnique.mockResolvedValue({
      plan: PlanTier.PRO,
      subscriptionStatus: 'ACTIVE',
      subscriptionEndsAt: new Date(Date.now() + 60_000),
    });

    const snapshot = await service.getSnapshot('user-id');

    expect(snapshot.plan).toBe(PlanTier.PRO);
    expect(snapshot.limits.maxWebsites).toBe(10);
  });

  it('keeps a cancelled plan through its period end and falls back to Free afterward', async () => {
    findUnique
      .mockResolvedValueOnce({
        plan: PlanTier.BUSINESS,
        subscriptionStatus: 'CANCELLED',
        subscriptionEndsAt: new Date(Date.now() + 60_000),
      })
      .mockResolvedValueOnce({
        plan: PlanTier.BUSINESS,
        subscriptionStatus: 'CANCELLED',
        subscriptionEndsAt: new Date(Date.now() - 60_000),
      });

    await expect(service.getSnapshot('user-id')).resolves.toMatchObject({
      plan: PlanTier.BUSINESS,
      limits: { maxWebsites: null },
    });
    await expect(service.getSnapshot('user-id')).resolves.toMatchObject({
      plan: PlanTier.FREE,
      limits: { maxWebsites: 1 },
    });
  });
});
