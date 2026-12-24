import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { SessionGuard } from '../auth/session.guard.js';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { AnalyzeWebsiteDto } from './dto/analyze-website.dto.js';
import { LighthouseHistoryDto } from './dto/lighthouse-history.dto.js';
import { LighthouseService } from './lighthouse.service.js';

@ApiTags('lighthouse')
@ApiCookieAuth('siteaudit_session')
@UseGuards(SessionGuard)
@Controller('lighthouse')
export class LighthouseController {
  constructor(private readonly lighthouse: LighthouseService) {}

  @Post('analyze')
  @Throttle({ default: { limit: 2, ttl: 60_000 } })
  @ApiOperation({ summary: 'Queue an authorized website Lighthouse analysis' })
  analyze(
    @Req() request: AuthenticatedRequest,
    @Body() input: AnalyzeWebsiteDto,
  ) {
    return this.lighthouse.submit(request.userId, input);
  }

  @Get('status/:jobId')
  @ApiOperation({ summary: 'Get Lighthouse analysis status and progress' })
  status(
    @Req() request: AuthenticatedRequest,
    @Param('jobId') jobId: string,
  ) {
    return this.lighthouse.status(request.userId, jobId);
  }

  @Get('result/:jobId')
  @ApiOperation({ summary: 'Get a completed Lighthouse report' })
  result(
    @Req() request: AuthenticatedRequest,
    @Param('jobId') jobId: string,
  ) {
    return this.lighthouse.result(request.userId, jobId);
  }

  @Get('history')
  @ApiOperation({ summary: 'List the current user’s Lighthouse report history' })
  history(
    @Req() request: AuthenticatedRequest,
    @Query() query: LighthouseHistoryDto,
  ) {
    return this.lighthouse.history(request.userId, query);
  }
}
