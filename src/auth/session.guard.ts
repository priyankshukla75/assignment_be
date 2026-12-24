import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';

export interface AuthenticatedRequest extends Request {
  userId: string;
  sessionId: string;
}

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.getCookie(request, 'siteaudit_session');
    if (!token) throw new UnauthorizedException('Please sign in to continue');

    const payload = await this.auth.verifyToken(token);
    if (!(await this.auth.isSessionActive(payload.sid, payload.sub))) {
      throw new UnauthorizedException(
        'Your session has expired. Please sign in again.',
      );
    }
    request.userId = payload.sub;
    request.sessionId = payload.sid;
    return true;
  }

  private getCookie(request: Request, name: string): string | undefined {
    const cookieHeader = request.headers.cookie;
    if (!cookieHeader) return undefined;
    const prefix = `${name}=`;
    const pair = cookieHeader
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    return pair?.slice(prefix.length);
  }
}
