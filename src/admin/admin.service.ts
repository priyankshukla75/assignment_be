import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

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

  async setDisabled(
    actingUserId: string,
    targetUserId: string,
    disabled: boolean,
  ) {
    if (actingUserId === targetUserId && disabled) {
      throw new BadRequestException('Administrators cannot disable their own account.');
    }
    const user = await this.prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('User not found');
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
}
