import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  name!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(24)
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message:
      'Username may only contain letters, numbers, hyphens, and underscores.',
  })
  username!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;

  @IsOptional()
  @IsString()
  @Matches(/^$|^https?:\/\/.+|^data:image\/(png|jpeg|jpg|webp|gif);base64,.+/i, {
    message: 'Avatar must be an http(s) URL or a valid image data URI.',
  })
  avatarUrl?: string;
}
