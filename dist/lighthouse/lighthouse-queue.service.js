var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var LighthouseQueueService_1;
import { Injectable, HttpException, HttpStatus, Logger, ServiceUnavailableException, } from '@nestjs/common';
import { Queue, Worker } from 'bullmq';
import { LighthouseAnalysisStatus, } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { loadEnvironment } from '../config/environment.js';
import { PerformanceAnalysisService } from '../audits/performance-analysis.service.js';
import { LighthouseRunnerService, } from './lighthouse-runner.service.js';
const QUEUE_NAME = 'lighthouse-analysis';
const MAX_QUEUED_JOBS = 30;
let LighthouseQueueService = LighthouseQueueService_1 = class LighthouseQueueService {
    prisma;
    runner;
    ai;
    logger = new Logger(LighthouseQueueService_1.name);
    environment = loadEnvironment();
    queue;
    worker;
    constructor(prisma, runner, ai) {
        this.prisma = prisma;
        this.runner = runner;
        this.ai = ai;
    }
    onModuleInit() {
        if (this.environment.LIGHTHOUSE_ALLOWED_HOSTS.length === 0)
            return;
        const connection = this.redisConnection();
        this.queue = new Queue(QUEUE_NAME, {
            connection,
            defaultJobOptions: {
                attempts: 2,
                backoff: { type: 'exponential', delay: 5000 },
                removeOnComplete: 1000,
                removeOnFail: 1000,
            },
        });
        this.worker = new Worker(QUEUE_NAME, (job) => this.process(job), {
            connection,
            concurrency: this.environment.LIGHTHOUSE_CONCURRENCY,
            lockDuration: this.environment.LIGHTHOUSE_TIMEOUT + 60_000,
        });
        this.queue.on('error', (error) => this.logger.error('Lighthouse queue connection failed', error.stack));
        this.worker.on('error', (error) => this.logger.error('Lighthouse worker connection failed', error.stack));
    }
    async onModuleDestroy() {
        await Promise.all([this.worker?.close(), this.queue?.close()]);
    }
    async enqueue(analysisId, target, device) {
        if (!this.queue) {
            throw new ServiceUnavailableException('Lighthouse is disabled. Configure LIGHTHOUSE_ALLOWED_HOSTS first.');
        }
        await this.queue.waitUntilReady();
        const counts = await this.queue.getJobCounts('waiting', 'active', 'delayed');
        if (Object.values(counts).reduce((total, count) => total + count, 0) >= MAX_QUEUED_JOBS) {
            throw new HttpException('The Lighthouse analysis queue is full. Try again later.', HttpStatus.TOO_MANY_REQUESTS);
        }
        await this.queue.add('analyze', {
            analysisId,
            url: target.url.toString(),
            device,
            address: target.address,
            family: target.family,
        }, { jobId: analysisId });
    }
    async process(job) {
        const { analysisId, url, device, address, family } = job.data;
        await this.prisma.lighthouseAnalysis.update({
            where: { id: analysisId },
            data: {
                status: LighthouseAnalysisStatus.PROCESSING,
                progress: 5,
                errorMessage: null,
            },
        });
        await job.updateProgress(5);
        try {
            const target = {
                url: new URL(url),
                address,
                family,
            };
            const report = await this.runner.analyze(target, device, async (progress) => {
                await job.updateProgress(progress);
                await this.prisma.lighthouseAnalysis.update({
                    where: { id: analysisId },
                    data: { progress },
                });
            });
            const aiRecommendations = await this.ai.analyzeLighthouse(report);
            await this.prisma.lighthouseAnalysis.update({
                where: { id: analysisId },
                data: {
                    status: LighthouseAnalysisStatus.COMPLETED,
                    progress: 100,
                    performanceScore: report.scores.performance,
                    accessibilityScore: report.scores.accessibility,
                    bestPracticesScore: report.scores.bestPractices,
                    seoScore: report.scores.seo,
                    metrics: report.metrics,
                    audits: report.audits,
                    ...(aiRecommendations ? { aiRecommendations } : {}),
                    completedAt: new Date(),
                },
            });
            await job.updateProgress(100);
        }
        catch (error) {
            const willRetry = job.attemptsMade + 1 < (job.opts.attempts ?? 1);
            await this.prisma.lighthouseAnalysis.update({
                where: { id: analysisId },
                data: {
                    status: willRetry
                        ? LighthouseAnalysisStatus.PENDING
                        : LighthouseAnalysisStatus.FAILED,
                    progress: 0,
                    errorMessage: willRetry
                        ? 'Lighthouse analysis failed and will be retried.'
                        : 'Lighthouse analysis could not be completed. Verify Chrome and the allowlisted website.',
                    completedAt: willRetry ? null : new Date(),
                },
            });
            this.logger.error(`Lighthouse analysis ${analysisId} failed`, error instanceof Error ? error.stack : undefined);
            throw error;
        }
    }
    redisConnection() {
        const url = new URL(this.environment.REDIS_URL);
        return {
            host: url.hostname,
            port: Number(url.port || 6379),
            ...(url.username ? { username: decodeURIComponent(url.username) } : {}),
            ...(url.password ? { password: decodeURIComponent(url.password) } : {}),
            ...(url.pathname.length > 1
                ? { db: Number(url.pathname.slice(1)) }
                : {}),
            ...(url.protocol === 'rediss:' ? { tls: {} } : {}),
            maxRetriesPerRequest: null,
        };
    }
};
LighthouseQueueService = LighthouseQueueService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        LighthouseRunnerService,
        PerformanceAnalysisService])
], LighthouseQueueService);
export { LighthouseQueueService };
//# sourceMappingURL=lighthouse-queue.service.js.map