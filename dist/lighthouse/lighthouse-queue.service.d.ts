import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import type { ValidatedPublicTarget } from '../audits/safe-website-fetcher.js';
import { PerformanceAnalysisService } from '../audits/performance-analysis.service.js';
import { LighthouseRunnerService, type LighthouseDeviceName } from './lighthouse-runner.service.js';
export type LighthouseJobData = {
    analysisId: string;
    url: string;
    device: LighthouseDeviceName;
    address: string;
    family: number;
};
export declare class LighthouseQueueService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private readonly runner;
    private readonly ai;
    private readonly logger;
    private readonly environment;
    private queue;
    private worker;
    constructor(prisma: PrismaService, runner: LighthouseRunnerService, ai: PerformanceAnalysisService);
    onModuleInit(): void;
    onModuleDestroy(): Promise<void>;
    enqueue(analysisId: string, target: ValidatedPublicTarget, device: LighthouseDeviceName): Promise<void>;
    private process;
    private redisConnection;
}
