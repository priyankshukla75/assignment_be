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
import { Body, Controller, Get, Param, Post, Query, Req, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { SessionGuard } from '../auth/session.guard.js';
import { AnalyzeWebsiteDto } from './dto/analyze-website.dto.js';
import { LighthouseHistoryDto } from './dto/lighthouse-history.dto.js';
import { LighthouseService } from './lighthouse.service.js';
let LighthouseController = class LighthouseController {
    lighthouse;
    constructor(lighthouse) {
        this.lighthouse = lighthouse;
    }
    analyze(request, input) {
        return this.lighthouse.submit(request.userId, input);
    }
    status(request, jobId) {
        return this.lighthouse.status(request.userId, jobId);
    }
    result(request, jobId) {
        return this.lighthouse.result(request.userId, jobId);
    }
    history(request, query) {
        return this.lighthouse.history(request.userId, query);
    }
};
__decorate([
    Post('analyze'),
    Throttle({ default: { limit: 2, ttl: 60_000 } }),
    ApiOperation({ summary: 'Queue an authorized website Lighthouse analysis' }),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AnalyzeWebsiteDto]),
    __metadata("design:returntype", void 0)
], LighthouseController.prototype, "analyze", null);
__decorate([
    Get('status/:jobId'),
    ApiOperation({ summary: 'Get Lighthouse analysis status and progress' }),
    __param(0, Req()),
    __param(1, Param('jobId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], LighthouseController.prototype, "status", null);
__decorate([
    Get('result/:jobId'),
    ApiOperation({ summary: 'Get a completed Lighthouse report' }),
    __param(0, Req()),
    __param(1, Param('jobId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], LighthouseController.prototype, "result", null);
__decorate([
    Get('history'),
    ApiOperation({ summary: 'List the current user’s Lighthouse report history' }),
    __param(0, Req()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, LighthouseHistoryDto]),
    __metadata("design:returntype", void 0)
], LighthouseController.prototype, "history", null);
LighthouseController = __decorate([
    ApiTags('lighthouse'),
    ApiCookieAuth('siteaudit_session'),
    UseGuards(SessionGuard),
    Controller('lighthouse'),
    __metadata("design:paramtypes", [LighthouseService])
], LighthouseController);
export { LighthouseController };
//# sourceMappingURL=lighthouse.controller.js.map