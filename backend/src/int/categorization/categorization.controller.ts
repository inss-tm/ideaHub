import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString, MinLength } from 'class-validator';
import { CategorizationService } from './categorization.service';

class CategorizeDto {
  @IsString()
  @MinLength(3)
  title!: string;

  @IsString()
  @MinLength(10)
  description!: string;
}

@Controller('intelligence/categorize')
@UseGuards(AuthGuard('jwt'))
export class CategorizationController {
  constructor(private readonly service: CategorizationService) {}

  @Post()
  categorize(@Body() body: CategorizeDto) {
    return this.service.suggestCategoryAndTags(body.title, body.description);
  }
}
