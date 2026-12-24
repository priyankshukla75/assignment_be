import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { AuthService } from '../auth/auth.service.js';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = await this.auth.getUser(request.userId);
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException('Administrator access is required.');
    }
    return true;
  }
}
