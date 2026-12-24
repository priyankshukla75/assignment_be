import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service.js';
import { CredentialsDto } from './dto/credentials.dto.js';
import { MockEmailService } from './mock-email.service.js';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    private readonly email;
    private readonly environment;
    constructor(prisma: PrismaService, jwt: JwtService, email: MockEmailService);
    register(credentials: CredentialsDto): Promise<{
        user: {
            id: string;
            email: string;
            role: import("../generated/prisma/enums.js").AccountRole;
            plan: import("../generated/prisma/enums.js").PlanTier;
            createdAt: Date;
        };
        accessToken: string;
        refreshToken: string;
        expiresAt: Date;
    }>;
    login(credentials: CredentialsDto): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
            role: import("../generated/prisma/enums.js").AccountRole;
            plan: import("../generated/prisma/enums.js").PlanTier;
        };
        accessToken: string;
        refreshToken: string;
        expiresAt: Date;
    }>;
    rotateRefreshToken(token: string | undefined): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresAt: Date;
    }>;
    requestPasswordReset(email: string): Promise<{
        message: string;
    }>;
    resetPassword(token: string, password: string): Promise<{
        success: true;
    }>;
    getUser(userId: string): Promise<{
        id: string;
        email: string;
        role: import("../generated/prisma/enums.js").AccountRole;
        plan: import("../generated/prisma/enums.js").PlanTier;
        subscriptionStatus: import("../generated/prisma/enums.js").SubscriptionStatus;
        subscriptionEndsAt: Date | null;
        createdAt: Date;
    }>;
    revokeSession(sessionId: string): Promise<void>;
    isSessionActive(sessionId: string, userId: string): Promise<boolean>;
    verifyToken(token: string): Promise<{
        sub: string;
        sid: string;
    }>;
    private createSession;
    private hashToken;
    private validatePasswordLength;
}
