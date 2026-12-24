import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../database/prisma.module.js';
import { BILLING_PROVIDER } from './billing-provider.js';
import { BillingController } from './billing.controller.js';
import { BillingService } from './billing.service.js';
import { MockBillingProvider } from './mock-billing.provider.js';
import { PlanService } from './plan.service.js';

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [BillingController],
  providers: [
    BillingService,
    PlanService,
    MockBillingProvider,
    { provide: BILLING_PROVIDER, useExisting: MockBillingProvider },
  ],
  exports: [BillingService, PlanService],
})
export class BillingModule {}
