import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  CurrentUser,
  SafeUser,
} from '../../common/decorators/current-user.decorator';
import { RecommendationsService } from './rec.service';

@Controller('intelligence/recommendations')
@UseGuards(AuthGuard('jwt'))
export class RecController {
  constructor(private readonly service: RecommendationsService) {}

  @Get()
  getRecommendations(
    @CurrentUser() user: SafeUser,
    @Query('limit') limit?: string,
  ) {
    return this.service.getRecommendations(user.id, Number(limit) || 6);
  }
}
