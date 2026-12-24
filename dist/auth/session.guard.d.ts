import { CanActivate, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
export interface AuthenticatedRequest extends Request {
    userId: string;
    sessionId: string;
}
export declare class SessionGuard implements CanActivate {
    private readonly auth;
    constructor(auth: AuthService);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private getCookie;
}
