import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
export declare class AuditSchedulerService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private readonly plans;
    private readonly logger;
    private timer;
    private scanning;
    constructor(prisma: PrismaService, plans: PlanService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private scan;
    private scheduleUser;
}
