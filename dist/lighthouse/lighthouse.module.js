var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { PerformanceAnalysisService } from '../audits/performance-analysis.service.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../database/prisma.module.js';
import { LighthouseController } from './lighthouse.controller.js';
import { LighthouseQueueService } from './lighthouse-queue.service.js';
import { LighthouseRunnerService } from './lighthouse-runner.service.js';
import { LighthouseService } from './lighthouse.service.js';
let LighthouseModule = class LighthouseModule {
};
LighthouseModule = __decorate([
    Module({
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
], LighthouseModule);
export { LighthouseModule };
//# sourceMappingURL=lighthouse.module.js.map