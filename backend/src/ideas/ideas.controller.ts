import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Response } from 'express';
import { CurrentUser, SafeUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../common/guards/optional-jwt-auth.guard';
import {
  CreateCommentDto,
  CreateIdeaDto,
  QueryIdeasDto,
  UpdateIdeaDto,
} from './dto/idea.dto';
import { IdeasService } from './ideas.service';

@Controller()
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  @Get('ideas')
  @UseGuards(OptionalJwtAuthGuard)
  findPublicFeed(
    @Query() query: QueryIdeasDto,
    @Res({ passthrough: true }) res: Response,
    @CurrentUser() user?: SafeUser | null,
  ) {
    res.setHeader('Vary', 'Authorization');
    res.setHeader(
      'Cache-Control',
      user
        ? 'private, max-age=15, stale-while-revalidate=30'
        : 'public, max-age=15, s-maxage=30, stale-while-revalidate=60',
    );
    return this.ideasService.findPublicFeed(query, user?.id);
  }

  @Get('ideas/mine')
  @UseGuards(JwtAuthGuard)
  findMine(@CurrentUser() user: SafeUser) {
    return this.ideasService.findMine(user.id);
  }

  @Get('ideas/:id')
  @UseGuards(OptionalJwtAuthGuard)
  findOne(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
    @CurrentUser() user?: SafeUser | null,
  ) {
    res.setHeader('Vary', 'Authorization');
    res.setHeader(
      'Cache-Control',
      user
        ? 'private, max-age=15, stale-while-revalidate=30'
        : 'public, max-age=15, s-maxage=30, stale-while-revalidate=60',
    );
    return this.ideasService.findOne(id, user);
  }

  @Post('ideas')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  create(@CurrentUser() user: SafeUser, @Body() dto: CreateIdeaDto) {
    return this.ideasService.create(user, dto);
  }

  @Patch('ideas/:id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @CurrentUser() user: SafeUser,
    @Body() dto: UpdateIdeaDto,
  ) {
    return this.ideasService.update(id, user, dto);
  }

  @Delete('ideas/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string, @CurrentUser() user: SafeUser) {
    return this.ideasService.remove(id, user);
  }

  @Post('ideas/:id/vote')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  toggleVote(@Param('id') id: string, @CurrentUser() user: SafeUser) {
    return this.ideasService.toggleVote(id, user);
  }

  @Post('ideas/:id/comments')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  addComment(
    @Param('id') id: string,
    @CurrentUser() user: SafeUser,
    @Body() dto: CreateCommentDto,
  ) {
    return this.ideasService.addComment(id, user, dto);
  }

  @Delete('comments/:id')
  @UseGuards(JwtAuthGuard)
  deleteComment(@Param('id') id: string, @CurrentUser() user: SafeUser) {
    return this.ideasService.deleteComment(id, user);
  }
}
