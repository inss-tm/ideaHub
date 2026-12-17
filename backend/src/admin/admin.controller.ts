import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser, SafeUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { AdminService } from './admin.service';
import { RejectIdeaDto } from './dto/reject-idea.dto';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  getStats() {
    return this.adminService.getStats();
  }

  @Get('ideas')
  listIdeas(@Query('status') status?: string) {
    return this.adminService.listAllIdeas(status);
  }

  @Get('comments')
  listComments() {
    return this.adminService.listAllComments();
  }

  @Get('audit-logs')
  listAuditLogs() {
    return this.adminService.listAuditLogs();
  }

  @Post('ideas/:id/approve')
  approve(@Param('id') id: string, @CurrentUser() admin: SafeUser) {
    return this.adminService.approveIdea(id, admin);
  }

  @Post('ideas/:id/reject')
  reject(
    @Param('id') id: string,
    @Body() dto: RejectIdeaDto,
    @CurrentUser() admin: SafeUser,
  ) {
    return this.adminService.rejectIdea(id, dto.reason, admin);
  }

  @Post('ideas/:id/pin')
  togglePin(@Param('id') id: string, @CurrentUser() admin: SafeUser) {
    return this.adminService.togglePin(id, admin);
  }

  @Post('ideas/:id/unpublish')
  unpublish(@Param('id') id: string, @CurrentUser() admin: SafeUser) {
    return this.adminService.unpublish(id, admin);
  }

  @Post('ideas/:id/republish')
  republish(@Param('id') id: string, @CurrentUser() admin: SafeUser) {
    return this.adminService.republish(id, admin);
  }
}
