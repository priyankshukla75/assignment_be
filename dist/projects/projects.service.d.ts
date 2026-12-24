import { Prisma } from '../generated/prisma/client.js';
import { SafeWebsiteFetcher } from '../audits/safe-website-fetcher.js';
import { PlanService } from '../billing/plan.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectScheduleDto } from './dto/update-project-schedule.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
export declare class ProjectsService {
    private readonly prisma;
    private readonly fetcher;
    private readonly plans;
    constructor(prisma: PrismaService, fetcher: SafeWebsiteFetcher, plans: PlanService);
    list(userId: string): Prisma.PrismaPromise<({
        audits: {
            id: string;
            createdAt: Date;
            status: import("../generated/prisma/enums.js").AuditStatus;
            overallScore: number | null;
            _count: {
                pages: number;
                issues: number;
            };
        }[];
        _count: {
            audits: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        name: string;
        domain: string;
        scheduleEnabled: boolean;
        auditIntervalMinutes: number;
        nextScheduledAt: Date | null;
    })[]>;
    create(userId: string, input: CreateProjectDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        name: string;
        domain: string;
        scheduleEnabled: boolean;
        auditIntervalMinutes: number;
        nextScheduledAt: Date | null;
    }>;
    update(userId: string, projectId: string, input: UpdateProjectDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        name: string;
        domain: string;
        scheduleEnabled: boolean;
        auditIntervalMinutes: number;
        nextScheduledAt: Date | null;
    }>;
    updateSchedule(userId: string, projectId: string, input: UpdateProjectScheduleDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        name: string;
        domain: string;
        scheduleEnabled: boolean;
        auditIntervalMinutes: number;
        nextScheduledAt: Date | null;
    }>;
    remove(userId: string, projectId: string): Promise<{
        success: true;
    }>;
    private normalizeDomain;
    private verifyLiveWebsite;
}
