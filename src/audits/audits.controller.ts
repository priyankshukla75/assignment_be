import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { SessionGuard } from '../auth/session.guard.js';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { UpdateIssueStatusDto } from './dto/update-issue-status.dto.js';
import { AuditsService } from './audits.service.js';

@ApiTags('audits')
@ApiCookieAuth('siteaudit_session')
@UseGuards(SessionGuard)
@Controller()
export class AuditsController {
  constructor(private readonly audits: AuditsService) {}

  @Post('projects/:projectId/audits')
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @ApiOperation({ summary: 'Start a bounded homepage audit for a project' })
  start(
    @Req() request: AuthenticatedRequest,
    @Param('projectId') projectId: string,
  ) {
    return this.audits.start(request.userId, projectId);
  }

  @Get('projects/:projectId/audits')
  @ApiOperation({ summary: 'List a project’s audit history' })
  listForProject(
    @Req() request: AuthenticatedRequest,
    @Param('projectId') projectId: string,
  ) {
    return this.audits.listForProject(request.userId, projectId);
  }

  @Get('audits/:auditId')
  @ApiOperation({ summary: 'Get an audit and its findings' })
  get(@Req() request: AuthenticatedRequest, @Param('auditId') auditId: string) {
    return this.audits.get(request.userId, auditId);
  }

  @Patch('audits/:auditId/issues/:issueId')
  @ApiOperation({ summary: 'Update the status of an audit finding' })
  updateIssueStatus(
    @Req() request: AuthenticatedRequest,
    @Param('auditId') auditId: string,
    @Param('issueId') issueId: string,
    @Body() input: UpdateIssueStatusDto,
  ) {
    return this.audits.updateIssueStatus(
      request.userId,
      auditId,
      issueId,
      input.status,
    );
  }
}
