import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { CredentialsDto } from './dto/credentials.dto.js';
import type { AuthenticatedRequest } from './session.guard.js';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(credentials: CredentialsDto, response: Response): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
        };
    }>;
    login(credentials: CredentialsDto, response: Response): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
        };
    }>;
    logout(request: AuthenticatedRequest, response: Response): Promise<{
        success: boolean;
    }>;
    me(request: AuthenticatedRequest): Promise<{
        id: string;
        email: string;
        createdAt: Date;
    }>;
    private setSessionCookie;
}
