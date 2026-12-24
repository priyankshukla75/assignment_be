import { Module } from '@nestjs/common';
import { PerformanceAnalysisService } from '../audits/performance-analysis.service.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../database/prisma.module.js';
import { LighthouseController } from './lighthouse.controller.js';
import { LighthouseQueueService } from './lighthouse-queue.service.js';
import { LighthouseRunnerService } from './lighthouse-runner.service.js';
import { LighthouseService } from './lighthouse.service.js';

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [LighthouseController],
  providers: [
    LighthouseQueueService,
    LighthouseRunnerService,
    LighthouseService,
    PerformanceAnalysisService,
    SafeWebsiteFetcher,
  ],
})
export class LighthouseModule {}
