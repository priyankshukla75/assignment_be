var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '../generated/prisma/client.js';
import { compare, hash } from 'bcryptjs';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { loadEnvironment } from '../config/environment.js';
import { PrismaService } from '../database/prisma.service.js';
import { MockEmailService } from './mock-email.service.js';
const REFRESH_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;
const ACCESS_LIFETIME_SECONDS = 15 * 60;
const RESET_LIFETIME_MS = 60 * 60 * 1000;
let AuthService = class AuthService {
    prisma;
    jwt;
    email;
    environment = loadEnvironment();
    constructor(prisma, jwt, email) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.email = email;
    }
    async register(credentials) {
        this.validatePasswordLength(credentials.password);
        const email = credentials.email.trim().toLowerCase();
        const existing = await this.prisma.user.findUnique({ where: { email } });
        if (existing) {
            throw new ConflictException('An account with this email already exists');
        }
        let user;
        try {
            user = await this.prisma.user.create({
                data: { email, passwordHash: await hash(credentials.password, 12) },
                select: { id: true, email: true, createdAt: true, role: true, plan: true },
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new ConflictException('An account with this email already exists');
            }
            throw error;
        }
        const session = await this.createSession(user.id);
        return {
            user,
            accessToken: session.accessToken,
            refreshToken: session.refreshToken,
            expiresAt: session.expiresAt,
        };
    }
    async login(credentials) {
        this.validatePasswordLength(credentials.password);
        const email = credentials.email.trim().toLowerCase();
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user ||
            user.disabled ||
            !(await compare(credentials.password, user.passwordHash))) {
            throw new UnauthorizedException('Email or password is incorrect');
        }
        const session = await this.createSession(user.id);
        return {
            user: {
                id: user.id,
                email: user.email,
                createdAt: user.createdAt,
                role: user.role,
                plan: user.plan,
            },
            accessToken: session.accessToken,
            refreshToken: session.refreshToken,
            expiresAt: session.expiresAt,
        };
    }
    async rotateRefreshToken(token) {
        if (!token)
            throw new UnauthorizedException('Sign in again to continue');
        const tokenHash = this.hashToken(token);
        const session = await this.prisma.session.findUnique({
            where: { refreshTokenHash: tokenHash },
            include: { user: { select: { id: true, disabled: true } } },
        });
        const now = new Date();
        if (!session ||
            session.expiresAt <= now ||
            session.user.disabled) {
            throw new UnauthorizedException('Your session has expired. Please sign in again.');
        }
        const refreshToken = randomBytes(32).toString('base64url');
        const expiresAt = new Date(Date.now() + REFRESH_LIFETIME_MS);
        const rotated = await this.prisma.session.updateMany({
            where: {
                id: session.id,
                refreshTokenHash: tokenHash,
                expiresAt: { gt: now },
            },
            data: {
                refreshTokenHash: this.hashToken(refreshToken),
                expiresAt,
            },
        });
        if (rotated.count !== 1) {
            throw new UnauthorizedException('Your session was already refreshed. Sign in again.');
        }
        return {
            accessToken: await this.jwt.signAsync({ sub: session.userId, sid: session.id }, { expiresIn: ACCESS_LIFETIME_SECONDS }),
            refreshToken,
            expiresAt,
        };
    }
    async requestPasswordReset(email) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
            select: { id: true, email: true },
        });
        if (user) {
            const token = randomBytes(32).toString('base64url');
            const now = new Date();
            await this.prisma.$transaction([
                this.prisma.passwordResetToken.updateMany({
                    where: { userId: user.id, usedAt: null },
                    data: { usedAt: now },
                }),
                this.prisma.passwordResetToken.create({
                    data: {
                        userId: user.id,
                        tokenHash: this.hashToken(token),
                        expiresAt: new Date(now.getTime() + RESET_LIFETIME_MS),
                    },
                }),
            ]);
            const resetUrl = new URL('/reset-password', this.environment.FRONTEND_URL);
            resetUrl.searchParams.set('token', token);
            await this.email.sendPasswordReset(user.email, resetUrl.toString());
        }
        return {
            message: 'If that email is registered, a password reset link has been sent.',
        };
    }
    async resetPassword(token, password) {
        this.validatePasswordLength(password);
        const tokenHash = this.hashToken(token);
        const reset = await this.prisma.passwordResetToken.findUnique({
            where: { tokenHash },
            select: { id: true, userId: true, expiresAt: true, usedAt: true },
        });
        const now = new Date();
        if (!reset || reset.usedAt || reset.expiresAt <= now) {
            throw new BadRequestException('This password reset link is invalid or expired.');
        }
        const passwordHash = await hash(password, 12);
        await this.prisma.$transaction(async (transaction) => {
            const consumed = await transaction.passwordResetToken.updateMany({
                where: {
                    id: reset.id,
                    tokenHash,
                    usedAt: null,
                    expiresAt: { gt: now },
                },
                data: { usedAt: now },
            });
            if (consumed.count !== 1) {
                throw new BadRequestException('This password reset link is invalid or expired.');
            }
            await transaction.user.update({
                where: { id: reset.userId },
                data: { passwordHash },
            });
            await transaction.session.deleteMany({ where: { userId: reset.userId } });
            await transaction.passwordResetToken.updateMany({
                where: { userId: reset.userId, usedAt: null },
                data: { usedAt: now },
            });
        });
        return { success: true };
    }
    async getUser(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId, disabled: false },
            select: {
                id: true,
                email: true,
                role: true,
                plan: true,
                subscriptionStatus: true,
                subscriptionEndsAt: true,
                createdAt: true,
            },
        });
        if (!user)
            throw new UnauthorizedException();
        return user;
    }
    async revokeSession(sessionId) {
        await this.prisma.session.deleteMany({ where: { id: sessionId } });
    }
    async isSessionActive(sessionId, userId) {
        const session = await this.prisma.session.findFirst({
            where: {
                id: sessionId,
                userId,
                expiresAt: { gt: new Date() },
                user: { is: { disabled: false } },
            },
            select: { id: true },
        });
        return session !== null;
    }
    async verifyToken(token) {
        try {
            const payload = await this.jwt.verifyAsync(token);
            if (!payload.sub || !payload.sid)
                throw new UnauthorizedException();
            return payload;
        }
        catch {
            throw new UnauthorizedException('Your session has expired. Please sign in again.');
        }
    }
    async createSession(userId) {
        const id = randomUUID();
        const refreshToken = randomBytes(32).toString('base64url');
        const expiresAt = new Date(Date.now() + REFRESH_LIFETIME_MS);
        await this.prisma.session.create({
            data: {
                id,
                userId,
                refreshTokenHash: this.hashToken(refreshToken),
                expiresAt,
            },
        });
        const accessToken = await this.jwt.signAsync({ sub: userId, sid: id }, { expiresIn: ACCESS_LIFETIME_SECONDS });
        return { accessToken, refreshToken, expiresAt };
    }
    hashToken(token) {
        return createHash('sha256').update(token).digest('hex');
    }
    validatePasswordLength(password) {
        if (Buffer.byteLength(password, 'utf8') > 72) {
            throw new BadRequestException('Password must be 72 UTF-8 bytes or fewer');
        }
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService,
        MockEmailService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map