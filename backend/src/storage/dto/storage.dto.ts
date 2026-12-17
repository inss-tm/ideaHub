import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { R2_MAX_FILE_BYTES } from '../r2-storage.service';

export class PresignR2Dto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  filename!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(120)
  contentType!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(R2_MAX_FILE_BYTES)
  sizeBytes?: number;
}

export class DeleteR2ObjectDto {
  @IsString()
  @MinLength(1)
  @MaxLength(400)
  key!: string;
}
