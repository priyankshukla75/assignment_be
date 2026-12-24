var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
let AdminService = class AdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    listUsers() {
        return this.prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
            select: {
                id: true,
                email: true,
                role: true,
                disabled: true,
                plan: true,
                subscriptionStatus: true,
                createdAt: true,
                _count: { select: { projects: true } },
            },
        });
    }
    async setDisabled(actingUserId, targetUserId, disabled) {
        if (actingUserId === targetUserId && disabled) {
            throw new BadRequestException('Administrators cannot disable their own account.');
        }
        const user = await this.prisma.user.findUnique({
            where: { id: targetUserId },
            select: { id: true },
        });
        if (!user)
            throw new NotFoundException('User not found');
        await this.prisma.$transaction(async (transaction) => {
            await transaction.user.update({
                where: { id: targetUserId },
                data: { disabled },
            });
            if (disabled) {
                await transaction.session.deleteMany({ where: { userId: targetUserId } });
            }
        });
        return { id: targetUserId, disabled };
    }
};
AdminService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AdminService);
export { AdminService };
//# sourceMappingURL=admin.service.js.map