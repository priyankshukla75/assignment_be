import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { SessionGuard } from '../auth/session.guard.js';
import { PrismaService } from '../database/prisma.service.js';
import { BillingModule } from './billing.module.js';

describe('BillingModule', () => {
  it('resolves the exported session guard for billing endpoints', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [BillingModule],
    })
      .overrideProvider(PrismaService)
      .useValue({})
      .compile();

    expect(moduleRef.get(SessionGuard)).toBeInstanceOf(SessionGuard);
    await moduleRef.close();
  });
});
