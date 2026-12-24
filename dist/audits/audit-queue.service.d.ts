import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { AuditProcessorService } from './audit-processor.service.js';
export declare class AuditQueueService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private readonly processor;
    private readonly logger;
    private readonly environment;
    private queue;
    private worker;
    private dispatchTimer;
    private dispatching;
    constructor(prisma: PrismaService, processor: AuditProcessorService);
    onModuleInit(): void;
    onModuleDestroy(): Promise<void>;
    enqueue(auditId: string, priority: number): Promise<void>;
    dispatchPending(): Promise<void>;
    private addJob;
    private process;
    private failAudit;
}
