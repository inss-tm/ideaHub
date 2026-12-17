import { IsString, MinLength } from 'class-validator';

export class RejectIdeaDto {
  @IsString()
  @MinLength(3)
  reason!: string;
}
