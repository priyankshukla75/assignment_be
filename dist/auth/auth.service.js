var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, BadRequestException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '../generated/prisma/client.js';
import { compare, hash } from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../database/prisma.service.js';
const SESSION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;
let AuthService = class AuthService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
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
                select: { id: true, email: true, createdAt: true },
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
        return { user, token: session.token, expiresAt: session.expiresAt };
    }
    async login(credentials) {
        this.validatePasswordLength(credentials.password);
        const email = credentials.email.trim().toLowerCase();
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user || !(await compare(credentials.password, user.passwordHash))) {
            throw new UnauthorizedException('Email or password is incorrect');
        }
        const session = await this.createSession(user.id);
        return {
            user: { id: user.id, email: user.email, createdAt: user.createdAt },
            token: session.token,
            expiresAt: session.expiresAt,
        };
    }
    async getUser(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, email: true, createdAt: true },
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
            where: { id: sessionId, userId, expiresAt: { gt: new Date() } },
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
        const expiresAt = new Date(Date.now() + SESSION_LIFETIME_MS);
        await this.prisma.session.create({ data: { id, userId, expiresAt } });
        const token = await this.jwt.signAsync({ sub: userId, sid: id });
        return { token, expiresAt };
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
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map