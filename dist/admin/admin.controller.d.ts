import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { AdminService } from './admin.service.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
export declare class AdminController {
    private readonly admin;
    constructor(admin: AdminService);
    listUsers(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        email: string;
        role: import("../generated/prisma/enums.js").AccountRole;
        disabled: boolean;
        plan: import("../generated/prisma/enums.js").PlanTier;
        subscriptionStatus: import("../generated/prisma/enums.js").SubscriptionStatus;
        createdAt: Date;
        _count: {
            projects: number;
        };
    }[]>;
    setUserStatus(request: AuthenticatedRequest, userId: string, input: UpdateUserStatusDto): Promise<{
        id: string;
        disabled: boolean;
    }>;
}
