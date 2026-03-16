import { Controller, Get, Patch, Post, Delete, Body, Param, UseGuards, Request, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';

import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateGalleryDto } from './dto/gallery.dto';
import { CheckUsernameDto } from './dto/check-username.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { createMulterOptions } from '../upload/upload.config';

@ApiTags('Profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async getProfile(@Request() req) {
    const profile = await this.profileService.getProfile(req.user.userId);
    return { message: 'Data Show Successfully', result: profile };
  }

  @Get(':id')
  async getProfileById(@Param('id') id: string) {
    const profile = await this.profileService.getProfileById(id);
    return { message: 'Data Show Successfully', result: profile };
  }

  @Patch()
  async updateProfile(@Request() req, @Body() updateDto: UpdateProfileDto) {
    const profile = await this.profileService.updateProfile(req.user.userId, updateDto);
    return { message: 'Record Updated Successfully', result: profile };
  }

  @Post('upload-profile-image')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(FileInterceptor('file', createMulterOptions('profile-images')))
  async uploadProfileImage(@Request() req, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('File is required');
    const result = await this.profileService.uploadProfileImage(req.user.userId, file.filename);
    return { message: 'File uploaded successfully', result };
  }

  @Post('upload-cover-image')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(FileInterceptor('file', createMulterOptions('cover-images')))
  async uploadCoverImage(@Request() req, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('File is required');
    const result = await this.profileService.uploadCoverImage(req.user.userId, file.filename);
    return { message: 'File uploaded successfully', result };
  }

  @Delete('remove-profile-image')
  async removeProfileImage(@Request() req) {
    await this.profileService.removeProfileImage(req.user.userId);
    return { message: 'Record deleted Successfully', result: null };
  }

  @Delete('remove-cover-image')
  async removeCoverImage(@Request() req) {
    await this.profileService.removeCoverImage(req.user.userId);
    return { message: 'Record deleted Successfully', result: null };
  }

  @Post('gallery')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { title: { type: 'string' }, status: { type: 'string' }, file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(FileInterceptor('file', createMulterOptions('gallery')))
  async addGalleryItem(
    @Request() req,
    @Body() galleryDto: CreateGalleryDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('File is required');
    const result = await this.profileService.addGalleryItem(
      req.user.userId,
      galleryDto.title,
      file.filename,
      galleryDto.status,
    );
    return { message: 'Record Created Successfully', result };
  }

  @Delete('gallery/:galleryId')
  async removeGalleryItem(@Request() req, @Param('galleryId') galleryId: string) {
    await this.profileService.removeGalleryItem(req.user.userId, galleryId);
    return { message: 'Record deleted Successfully', result: null };
  }

  @Post('check-username')
  async checkUsername(@Body() dto: CheckUsernameDto) {
    const result = await this.profileService.checkUsername(dto.username);
    return { message: result.message, result: null };
  }
}
