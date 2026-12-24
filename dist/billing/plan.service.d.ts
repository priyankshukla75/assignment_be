import { PrismaService } from '../database/prisma.service.js';
import { type PlanSnapshot } from './plan-catalog.js';
export declare class PlanService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getSnapshot(userId: string): Promise<PlanSnapshot>;
}
