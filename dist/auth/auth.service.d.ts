import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service.js';
import { CredentialsDto } from './dto/credentials.dto.js';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    register(credentials: CredentialsDto): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
        };
        token: string;
        expiresAt: Date;
    }>;
    login(credentials: CredentialsDto): Promise<{
        user: {
            id: string;
            email: string;
            createdAt: Date;
        };
        token: string;
        expiresAt: Date;
    }>;
    getUser(userId: string): Promise<{
        id: string;
        email: string;
        createdAt: Date;
    }>;
    revokeSession(sessionId: string): Promise<void>;
    isSessionActive(sessionId: string, userId: string): Promise<boolean>;
    verifyToken(token: string): Promise<{
        sub: string;
        sid: string;
    }>;
    private createSession;
    private validatePasswordLength;
}
