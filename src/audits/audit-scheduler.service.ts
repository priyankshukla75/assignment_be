import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';

const SCHEDULE_SCAN_MS = 15_000;

@Injectable()
export class AuditSchedulerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AuditSchedulerService.name);
  private timer: NodeJS.Timeout | undefined;
  private scanning = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly plans: PlanService,
  ) {}

  onModuleInit(): void {
    this.timer = setInterval(() => {
      void this.scan().catch((error: unknown) =>
        this.logger.error(
          'Scheduled audit scan failed',
          error instanceof Error ? error.stack : undefined,
        ),
      );
    }, SCHEDULE_SCAN_MS);
    this.timer.unref();
    void this.scan().catch((error: unknown) =>
      this.logger.error(
        'Initial scheduled audit scan failed',
        error instanceof Error ? error.stack : undefined,
      ),
    );
  }

  onModuleDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  private async scan(): Promise<void> {
    if (this.scanning) return;
    this.scanning = true;
    try {
      const users = await this.prisma.project.findMany({
        where: { scheduleEnabled: true, user: { is: { disabled: false } } },
        distinct: ['userId'],
        select: { userId: true },
      });
      for (const { userId } of users) {
        await this.scheduleUser(userId);
      }
    } finally {
      this.scanning = false;
    }
  }

  private async scheduleUser(userId: string): Promise<void> {
    const snapshot = await this.plans.getSnapshot(userId);
    const projects = await this.prisma.project.findMany({
      where: { userId, scheduleEnabled: true },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      select: {
        id: true,
        domain: true,
        auditIntervalMinutes: true,
        nextScheduledAt: true,
      },
    });
    const allowed = snapshot.limits.maxWebsites ?? projects.length;
    const now = new Date();

    for (const [index, project] of projects.entries()) {
      if (index >= allowed) {
        await this.prisma.project.update({
          where: { id: project.id },
          data: { scheduleEnabled: false, nextScheduledAt: null },
        });
        continue;
      }
      if (
        project.auditIntervalMinutes <
        snapshot.limits.minimumIntervalMinutes
      ) {
        await this.prisma.project.update({
          where: { id: project.id },
          data: {
            auditIntervalMinutes: snapshot.limits.minimumIntervalMinutes,
            nextScheduledAt: new Date(
              now.getTime() +
                snapshot.limits.minimumIntervalMinutes * 60_000,
            ),
          },
        });
        continue;
      }
      const dueAt = project.nextScheduledAt ?? now;
      if (dueAt > now) continue;

      const nextScheduledAt = new Date(
        now.getTime() + project.auditIntervalMinutes * 60_000,
      );
      const where = {
        id: project.id,
        userId,
        scheduleEnabled: true,
        ...(project.nextScheduledAt
          ? {
              nextScheduledAt: {
                equals: project.nextScheduledAt,
                lte: now,
              },
            }
          : { nextScheduledAt: null }),
      };
      await this.prisma.$transaction(async (transaction) => {
        const claimed = await transaction.project.updateMany({
          where,
          data: { nextScheduledAt },
        });
        if (claimed.count !== 1) return;
        await transaction.audit.create({
          data: {
            projectId: project.id,
            status: AuditStatus.QUEUED,
            priority: snapshot.limits.priority,
            availableAt: now,
            idempotencyKey: `schedule:${project.id}:${dueAt.toISOString()}`,
          },
        });
      });
    }
  }
}
