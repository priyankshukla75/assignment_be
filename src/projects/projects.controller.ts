import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SessionGuard } from '../auth/session.guard.js';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
import { UpdateProjectScheduleDto } from './dto/update-project-schedule.dto.js';
import { ProjectsService } from './projects.service.js';

@ApiTags('projects')
@ApiCookieAuth('siteaudit_session')
@UseGuards(SessionGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'List the current user’s projects' })
  list(@Req() request: AuthenticatedRequest) {
    return this.projects.list(request.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a website project' })
  create(
    @Req() request: AuthenticatedRequest,
    @Body() input: CreateProjectDto,
  ) {
    return this.projects.create(request.userId, input);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a website project' })
  update(
    @Req() request: AuthenticatedRequest,
    @Param('id') projectId: string,
    @Body() input: UpdateProjectDto,
  ) {
    return this.projects.update(request.userId, projectId, input);
  }

  @Patch(':id/schedule')
  @ApiOperation({ summary: 'Set a plan-limited audit schedule' })
  updateSchedule(
    @Req() request: AuthenticatedRequest,
    @Param('id') projectId: string,
    @Body() input: UpdateProjectScheduleDto,
  ) {
    return this.projects.updateSchedule(request.userId, projectId, input);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a website project' })
  remove(@Req() request: AuthenticatedRequest, @Param('id') projectId: string) {
    return this.projects.remove(request.userId, projectId);
  }
}
