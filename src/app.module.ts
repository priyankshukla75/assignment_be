import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module.js';
import { AuditsController } from './audits/audits.controller.js';
import { AuditsService } from './audits/audits.service.js';
import { PerformanceAnalysisService } from './audits/performance-analysis.service.js';
import { SafeWebsiteFetcher } from './audits/safe-website-fetcher.js';
import { PrismaModule } from './database/prisma.module.js';
import { HealthController } from './health.controller.js';
import { ProjectsController } from './projects/projects.controller.js';
import { ProjectsService } from './projects/projects.service.js';
import { LighthouseModule } from './lighthouse/lighthouse.module.js';
import { BillingModule } from './billing/billing.module.js';
import { AdminModule } from './admin/admin.module.js';
import { AuditProcessorService } from './audits/audit-processor.service.js';
import { AuditQueueService } from './audits/audit-queue.service.js';
import { AuditSchedulerService } from './audits/audit-scheduler.service.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    BillingModule,
    LighthouseModule,
    AdminModule,
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
  ],
  controllers: [
    AuditsController,
    HealthController,
    ProjectsController,
  ],
  providers: [
    AuditsService,
    AuditProcessorService,
    AuditQueueService,
    AuditSchedulerService,
    PerformanceAnalysisService,
    ProjectsService,
    SafeWebsiteFetcher,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
