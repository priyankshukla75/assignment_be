import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Job, Queue, Worker } from 'bullmq';
import { AuditStatus } from '../generated/prisma/client.js';
import { loadEnvironment } from '../config/environment.js';
import { PrismaService } from '../database/prisma.service.js';
import { redisConnectionOptions } from '../database/redis-connection.js';
import {
  AuditProcessorService,
  PermanentAuditError,
} from './audit-processor.service.js';

const QUEUE_NAME = 'website-audits';
const MAX_DISPATCH_BATCH = 25;

type AuditJob = { auditId: string };

@Injectable()
export class AuditQueueService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AuditQueueService.name);
  private readonly environment = loadEnvironment();
  private queue: Queue<AuditJob> | undefined;
  private worker: Worker<AuditJob> | undefined;
  private dispatchTimer: NodeJS.Timeout | undefined;
  private dispatching = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly processor: AuditProcessorService,
  ) {}

  onModuleInit(): void {
    const connection = redisConnectionOptions(this.environment.REDIS_URL);
    this.queue = new Queue<AuditJob>(QUEUE_NAME, {
      connection,
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 5000 },
        removeOnComplete: 1000,
        removeOnFail: 1000,
      },
    });
    this.worker = new Worker<AuditJob>(
      QUEUE_NAME,
      (job) => this.process(job),
      { connection, concurrency: 2, lockDuration: 180_000 },
    );
    this.queue.on('error', (error) =>
      this.logger.error('Audit queue connection failed', error.stack),
    );
    this.worker.on('error', (error) =>
      this.logger.error('Audit worker connection failed', error.stack),
    );
    this.dispatchTimer = setInterval(() => {
      void this.dispatchPending().catch((error: unknown) =>
        this.logger.error(
          'Could not dispatch pending audit jobs',
          error instanceof Error ? error.stack : undefined,
        ),
      );
    }, 10_000);
    this.dispatchTimer.unref();
  }

  async onModuleDestroy(): Promise<void> {
    if (this.dispatchTimer) clearInterval(this.dispatchTimer);
    await Promise.all([this.worker?.close(), this.queue?.close()]);
  }

  async enqueue(auditId: string, priority: number): Promise<void> {
    if (!this.queue) {
      throw new ServiceUnavailableException('The audit queue is not available.');
    }
    await this.addJob(auditId, priority);
  }

  async dispatchPending(): Promise<void> {
    if (!this.queue || this.dispatching) return;
    this.dispatching = true;
    try {
      await this.queue.waitUntilReady();
      const pending = await this.prisma.audit.findMany({
        where: {
          status: AuditStatus.QUEUED,
          availableAt: { lte: new Date() },
        },
        orderBy: [{ priority: 'desc' }, { createdAt: 'asc' }],
        take: MAX_DISPATCH_BATCH,
        select: { id: true, priority: true },
      });
      for (const audit of pending) {
        await this.addJob(audit.id, audit.priority);
      }
    } finally {
      this.dispatching = false;
    }
  }

  private async addJob(auditId: string, priority: number): Promise<void> {
    await this.queue?.add(
      'analyze',
      { auditId },
      {
        jobId: auditId,
        priority: Math.max(1, 3 - priority),
      },
    );
  }

  private async process(job: Job<AuditJob>): Promise<void> {
    const audit = await this.prisma.audit.findUnique({
      where: { id: job.data.auditId },
      select: { id: true, status: true },
    });
    if (
      !audit ||
      audit.status === AuditStatus.COMPLETED ||
      audit.status === AuditStatus.CANCELLED
    ) {
      return;
    }

    await this.prisma.audit.update({
      where: { id: audit.id },
      data: {
        status: AuditStatus.RUNNING,
        startedAt: new Date(),
        attempts: { increment: 1 },
        error: null,
      },
    });
    try {
      await this.processor.run(audit.id);
    } catch (error) {
      if (error instanceof PermanentAuditError) {
        await this.failAudit(audit.id, error.message);
        return;
      }
      const attempt = job.attemptsMade + 1;
      const willRetry = attempt < (job.opts.attempts ?? 1);
      const delay = 5000 * 2 ** (attempt - 1);
      await this.prisma.audit.update({
        where: { id: audit.id },
        data: {
          status: willRetry ? AuditStatus.QUEUED : AuditStatus.FAILED,
          availableAt: willRetry ? new Date(Date.now() + delay) : new Date(),
          completedAt: willRetry ? null : new Date(),
          error: willRetry
            ? 'The audit encountered a temporary error and will retry.'
            : 'The audit failed after several attempts. Verify that the website is reachable.',
        },
      });
      this.logger.error(
        `Audit ${audit.id} attempt ${attempt} failed`,
        error instanceof Error ? error.stack : undefined,
      );
      if (willRetry) throw error;
    }
  }

  private async failAudit(auditId: string, message: string): Promise<void> {
    await this.prisma.audit.update({
      where: { id: auditId },
      data: {
        status: AuditStatus.FAILED,
        error: message,
        completedAt: new Date(),
      },
    });
  }
}
