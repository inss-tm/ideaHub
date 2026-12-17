import { Controller, Get, Param, Patch, Sse, UseGuards } from '@nestjs/common';
import { Observable } from 'rxjs';
import { CurrentUser, SafeUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  list(@CurrentUser() user: SafeUser) {
    return this.notificationsService.listForUser(user.id);
  }

  @Sse('stream')
  stream(@CurrentUser() user: SafeUser): Observable<MessageEvent> {
    return this.notificationsService.streamForUser(user.id);
  }

  @Patch(':id/read')
  markRead(@CurrentUser() user: SafeUser, @Param('id') id: string) {
    return this.notificationsService.markAsRead(user.id, id);
  }

  @Patch('read-all')
  markAllRead(@CurrentUser() user: SafeUser) {
    return this.notificationsService.markAllAsRead(user.id);
  }
}
