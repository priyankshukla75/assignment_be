var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { InvalidProjectDomainError, normalizeProjectDomain } from './domain.js';
let ProjectsService = class ProjectsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(userId) {
        return this.prisma.project.findMany({
            where: { userId },
            orderBy: { updatedAt: 'desc' },
            include: {
                audits: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                    select: {
                        id: true,
                        status: true,
                        overallScore: true,
                        createdAt: true,
                        _count: { select: { issues: true, pages: true } },
                    },
                },
                _count: { select: { audits: true } },
            },
        });
    }
    async create(userId, input) {
        const domain = this.normalizeDomain(input.domain);
        try {
            return await this.prisma.project.create({
                data: { userId, name: input.name.trim(), domain },
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new ConflictException('This website is already in your projects');
            }
            throw error;
        }
    }
    async update(userId, projectId, input) {
        const existing = await this.prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!existing)
            throw new NotFoundException('Project not found');
        try {
            return await this.prisma.project.update({
                where: { id: projectId },
                data: {
                    ...(input.name === undefined ? {} : { name: input.name.trim() }),
                    ...(input.domain === undefined
                        ? {}
                        : { domain: this.normalizeDomain(input.domain) }),
                },
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new ConflictException('This website is already in your projects');
            }
            throw error;
        }
    }
    async remove(userId, projectId) {
        const result = await this.prisma.project.deleteMany({
            where: { id: projectId, userId },
        });
        if (result.count === 0)
            throw new NotFoundException('Project not found');
        return { success: true };
    }
    normalizeDomain(value) {
        try {
            return normalizeProjectDomain(value);
        }
        catch (error) {
            if (error instanceof TypeError ||
                error instanceof InvalidProjectDomainError) {
                throw new BadRequestException(error.message);
            }
            throw error;
        }
    }
};
ProjectsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ProjectsService);
export { ProjectsService };
//# sourceMappingURL=projects.service.js.map