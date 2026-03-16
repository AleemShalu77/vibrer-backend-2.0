import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GalleryStatus } from '../entities/gallery.entity';

export class CreateGalleryDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ enum: GalleryStatus, default: GalleryStatus.ACTIVE })
  @IsOptional()
  @IsEnum(GalleryStatus)
  status?: GalleryStatus;
}
