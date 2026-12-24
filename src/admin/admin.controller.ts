import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { SessionGuard } from '../auth/session.guard.js';
import { AdminGuard } from './admin.guard.js';
import { AdminService } from './admin.service.js';
import { UpdateUserStatusDto } from './dto/update-user-status.dto.js';

@ApiTags('admin')
@ApiCookieAuth('siteaudit_session')
@UseGuards(SessionGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('users')
  @ApiOperation({ summary: 'List up to 100 accounts' })
  listUsers() {
    return this.admin.listUsers();
  }

  @Patch('users/:userId')
  @ApiOperation({ summary: 'Enable or disable an account' })
  setUserStatus(
    @Req() request: AuthenticatedRequest,
    @Param('userId') userId: string,
    @Body() input: UpdateUserStatusDto,
  ) {
    return this.admin.setDisabled(request.userId, userId, input.disabled);
  }
}
