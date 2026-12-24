var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, } from '@nestjs/common';
import { AuthService } from './auth.service.js';
let SessionGuard = class SessionGuard {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = this.getCookie(request, 'siteaudit_session');
        if (!token)
            throw new UnauthorizedException('Please sign in to continue');
        const payload = await this.auth.verifyToken(token);
        if (!(await this.auth.isSessionActive(payload.sid, payload.sub))) {
            throw new UnauthorizedException('Your session has expired. Please sign in again.');
        }
        request.userId = payload.sub;
        request.sessionId = payload.sid;
        return true;
    }
    getCookie(request, name) {
        const cookieHeader = request.headers.cookie;
        if (!cookieHeader)
            return undefined;
        const prefix = `${name}=`;
        const pair = cookieHeader
            .split(';')
            .map((part) => part.trim())
            .find((part) => part.startsWith(prefix));
        return pair?.slice(prefix.length);
    }
};
SessionGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AuthService])
], SessionGuard);
export { SessionGuard };
//# sourceMappingURL=session.guard.js.map