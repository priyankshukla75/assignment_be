import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
import { UpdateProjectScheduleDto } from './dto/update-project-schedule.dto.js';
import { ProjectsService } from './projects.service.js';
export declare class ProjectsController {
    private readonly projects;
    constructor(projects: ProjectsService);
    list(request: AuthenticatedRequest): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<({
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
    create(request: AuthenticatedRequest, input: CreateProjectDto): Promise<{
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
    update(request: AuthenticatedRequest, projectId: string, input: UpdateProjectDto): Promise<{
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
    updateSchedule(request: AuthenticatedRequest, projectId: string, input: UpdateProjectScheduleDto): Promise<{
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
    remove(request: AuthenticatedRequest, projectId: string): Promise<{
        success: true;
    }>;
}
