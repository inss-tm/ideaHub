import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  CurrentUser,
  SafeUser,
} from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/optional-jwt-auth.guard';
import { SearchService } from './search.service';

@Controller('intelligence/search')
export class SearchController {
  constructor(private readonly service: SearchService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  async search(
    @Query('q') query: string,
    @Query('limit') limit?: string,
    @CurrentUser() user?: SafeUser,
  ) {
    if (!query || query.trim().length < 2) {
      throw new BadRequestException(
        'Search query must contain at least 2 characters',
      );
    }

    return this.service.search(
      query.trim(),
      Number(limit) || 10,
      user?.id,
    );
  }
}
