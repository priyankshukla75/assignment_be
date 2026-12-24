var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuditSchedulerService_1;
import { Injectable, Logger } from '@nestjs/common';
import { AuditStatus } from '../generated/prisma/client.js';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
const SCHEDULE_SCAN_MS = 15_000;
let AuditSchedulerService = AuditSchedulerService_1 = class AuditSchedulerService {
    prisma;
    plans;
    logger = new Logger(AuditSchedulerService_1.name);
    timer;
    scanning = false;
    constructor(prisma, plans) {
        this.prisma = prisma;
        this.plans = plans;
    }
    onModuleInit() {
        this.timer = setInterval(() => {
            void this.scan().catch((error) => this.logger.error('Scheduled audit scan failed', error instanceof Error ? error.stack : undefined));
        }, SCHEDULE_SCAN_MS);
        this.timer.unref();
        void this.scan().catch((error) => this.logger.error('Initial scheduled audit scan failed', error instanceof Error ? error.stack : undefined));
    }
    onModuleDestroy() {
        if (this.timer)
            clearInterval(this.timer);
    }
    async scan() {
        if (this.scanning)
            return;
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
        }
        finally {
            this.scanning = false;
        }
    }
    async scheduleUser(userId) {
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
            if (project.auditIntervalMinutes <
                snapshot.limits.minimumIntervalMinutes) {
                await this.prisma.project.update({
                    where: { id: project.id },
                    data: {
                        auditIntervalMinutes: snapshot.limits.minimumIntervalMinutes,
                        nextScheduledAt: new Date(now.getTime() +
                            snapshot.limits.minimumIntervalMinutes * 60_000),
                    },
                });
                continue;
            }
            const dueAt = project.nextScheduledAt ?? now;
            if (dueAt > now)
                continue;
            const nextScheduledAt = new Date(now.getTime() + project.auditIntervalMinutes * 60_000);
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
                if (claimed.count !== 1)
                    return;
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
};
AuditSchedulerService = AuditSchedulerService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        PlanService])
], AuditSchedulerService);
export { AuditSchedulerService };
//# sourceMappingURL=audit-scheduler.service.js.map