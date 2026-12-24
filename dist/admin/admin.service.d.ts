import { PrismaService } from '../database/prisma.service.js';
export declare class AdminService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    setDisabled(actingUserId: string, targetUserId: string, disabled: boolean): Promise<{
        id: string;
        disabled: boolean;
    }>;
}
