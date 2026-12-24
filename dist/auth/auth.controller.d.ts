import type { Request } from 'express';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { CredentialsDto } from './dto/credentials.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import type { AuthenticatedRequest } from './session.guard.js';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(credentials: CredentialsDto, response: Response): Promise<{
        user: {
            id: string;
            email: string;
            role: import("../generated/prisma/enums.js").AccountRole;
            plan: import("../generated/prisma/enums.js").PlanTier;
            createdAt: Date;
        };
    }>;
    login(credentials: CredentialsDto, response: Response): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
            role: import("../generated/prisma/enums.js").AccountRole;
            plan: import("../generated/prisma/enums.js").PlanTier;
        };
    }>;
    refresh(request: Request, response: Response): Promise<{
        success: boolean;
    }>;
    forgotPassword(input: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(input: ResetPasswordDto, response: Response): Promise<{
        success: true;
    }>;
    logout(request: AuthenticatedRequest, response: Response): Promise<{
        success: boolean;
    }>;
    me(request: AuthenticatedRequest): Promise<{
        id: string;
        email: string;
        role: import("../generated/prisma/enums.js").AccountRole;
        plan: import("../generated/prisma/enums.js").PlanTier;
        subscriptionStatus: import("../generated/prisma/enums.js").SubscriptionStatus;
        subscriptionEndsAt: Date | null;
        createdAt: Date;
    }>;
    private setSessionCookies;
    private clearSessionCookies;
    private getCookie;
}
