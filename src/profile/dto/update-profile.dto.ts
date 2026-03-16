import { IsOptional, IsString, IsEnum, IsBoolean, IsDateString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Gender, Visibility } from '../entities/user-profile.entity';

export class UpdateProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  full_name?: string;

  @ApiPropertyOptional({ enum: Gender })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  date_of_birth?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  country?: string;

  @ApiPropertyOptional({ enum: Visibility })
  @IsOptional()
  @IsEnum(Visibility)
  visibility?: Visibility;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  concert_artist?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  link_facebook?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  link_twitter?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  link_instagram?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  link_youtube?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  link_website?: string;
}
