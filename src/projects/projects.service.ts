import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../database/prisma.service.js';
import { InvalidProjectDomainError, normalizeProjectDomain } from './domain.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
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

  async create(userId: string, input: CreateProjectDto) {
    const domain = this.normalizeDomain(input.domain);
    try {
      return await this.prisma.project.create({
        data: { userId, name: input.name.trim(), domain },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This website is already in your projects');
      }
      throw error;
    }
  }

  async update(userId: string, projectId: string, input: UpdateProjectDto) {
    const existing = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });
    if (!existing) throw new NotFoundException('Project not found');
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
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This website is already in your projects');
      }
      throw error;
    }
  }

  async remove(userId: string, projectId: string): Promise<{ success: true }> {
    const result = await this.prisma.project.deleteMany({
      where: { id: projectId, userId },
    });
    if (result.count === 0) throw new NotFoundException('Project not found');
    return { success: true };
  }

  private normalizeDomain(value: string): string {
    try {
      return normalizeProjectDomain(value);
    } catch (error) {
      if (
        error instanceof TypeError ||
        error instanceof InvalidProjectDomainError
      ) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }
}
