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
import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { SessionGuard } from '../auth/session.guard.js';
import { UpdateIssueStatusDto } from './dto/update-issue-status.dto.js';
import { AuditsService } from './audits.service.js';
let AuditsController = class AuditsController {
    audits;
    constructor(audits) {
        this.audits = audits;
    }
    start(request, projectId) {
        return this.audits.start(request.userId, projectId);
    }
    listForProject(request, projectId) {
        return this.audits.listForProject(request.userId, projectId);
    }
    get(request, auditId) {
        return this.audits.get(request.userId, auditId);
    }
    updateIssueStatus(request, auditId, issueId, input) {
        return this.audits.updateIssueStatus(request.userId, auditId, issueId, input.status);
    }
};
__decorate([
    Post('projects/:projectId/audits'),
    Throttle({ default: { limit: 3, ttl: 60_000 } }),
    ApiOperation({ summary: 'Start a bounded homepage audit for a project' }),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AuditsController.prototype, "start", null);
__decorate([
    Get('projects/:projectId/audits'),
    ApiOperation({ summary: 'List a project’s audit history' }),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AuditsController.prototype, "listForProject", null);
__decorate([
    Get('audits/:auditId'),
    ApiOperation({ summary: 'Get an audit and its findings' }),
    __param(0, Req()),
    __param(1, Param('auditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AuditsController.prototype, "get", null);
__decorate([
    Patch('audits/:auditId/issues/:issueId'),
    ApiOperation({ summary: 'Update the status of an audit finding' }),
    __param(0, Req()),
    __param(1, Param('auditId')),
    __param(2, Param('issueId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, UpdateIssueStatusDto]),
    __metadata("design:returntype", void 0)
], AuditsController.prototype, "updateIssueStatus", null);
AuditsController = __decorate([
    ApiTags('audits'),
    ApiCookieAuth('siteaudit_session'),
    UseGuards(SessionGuard),
    Controller(),
    __metadata("design:paramtypes", [AuditsService])
], AuditsController);
export { AuditsController };
//# sourceMappingURL=audits.controller.js.map