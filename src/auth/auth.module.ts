import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { loadEnvironment } from '../config/environment.js';
import { PrismaModule } from '../database/prisma.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SessionGuard } from './session.guard.js';

const environment = loadEnvironment();

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: environment.AUTH_SECRET,
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, SessionGuard],
  exports: [AuthService, SessionGuard],
})
export class AuthModule {}
