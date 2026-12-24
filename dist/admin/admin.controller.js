var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Patch, Req, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SessionGuard } from '../auth/session.guard.js';
import { AdminGuard } from './admin.guard.js';
import { AdminService } from './admin.service.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';
let AdminController = class AdminController {
    admin;
    constructor(admin) {
        this.admin = admin;
    }
    listUsers() {
        return this.admin.listUsers();
    }
    setUserStatus(request, userId, input) {
        return this.admin.setDisabled(request.userId, userId, input.disabled);
    }
};
__decorate([
    Get('users'),
    ApiOperation({ summary: 'List up to 100 accounts' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listUsers", null);
__decorate([
    Patch('users/:userId'),
    ApiOperation({ summary: 'Enable or disable an account' }),
    __param(0, Req()),
    __param(1, Param('userId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateUserStatusDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "setUserStatus", null);
AdminController = __decorate([
    ApiTags('admin'),
    ApiCookieAuth('siteaudit_session'),
    UseGuards(SessionGuard, AdminGuard),
    Controller('admin'),
    __metadata("design:paramtypes", [AdminService])
], AdminController);
export { AdminController };
//# sourceMappingURL=admin.controller.js.map