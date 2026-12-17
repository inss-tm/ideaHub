import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString, MinLength } from 'class-validator';
import { DuplicatesService } from './duplicates.service';

class CheckDuplicateDto {
  @IsString()
  @MinLength(5)
  title!: string;

  @IsString()
  @MinLength(10)
  description!: string;
}

@Controller('intelligence/duplicates')
@UseGuards(AuthGuard('jwt'))
export class DuplicatesController {
  constructor(private service: DuplicatesService) {}

  @Post('check')
  check(@Body() body: CheckDuplicateDto) {
    return this.service.detectDuplicates(
      body.title,
      body.description,
    );
  }
}