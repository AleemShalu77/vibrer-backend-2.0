import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as fs from 'fs';
import * as path from 'path';

import { UserProfile } from './entities/user-profile.entity';
import { Gallery } from './entities/gallery.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateGalleryDto } from './dto/gallery.dto';
import { MESSAGES } from '../common/constants/messages';
import { User, UserDocument } from '../auth/schemas/user.schema';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(UserProfile)
    private profileRepo: Repository<UserProfile>,
    @InjectRepository(Gallery)
    private galleryRepo: Repository<Gallery>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async getOrCreateProfile(mongoUserId: string): Promise<UserProfile> {
    let profile = await this.profileRepo.findOne({ where: { mongoUserId } });
    if (!profile) {
      profile = this.profileRepo.create({ mongoUserId });
      await this.profileRepo.save(profile);
    }
    return profile;
  }

  async getProfile(mongoUserId: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    const galleries = await this.galleryRepo.find({ where: { profileId: profile.id } });
    const user = await this.userModel.findById(mongoUserId).select({ password: 0, verification_token: 0, forgotPasswordToken: 0 }).exec();
    
    return { ...profile, galleries, user_info: user };
  }

  async getProfileById(id: string) {
    const profile = await this.profileRepo.findOne({ where: { mongoUserId: id } });
    if (!profile) throw new NotFoundException(MESSAGES.NOT_FOUND);
    
    const galleries = await this.galleryRepo.find({ where: { profileId: profile.id } });
    const user = await this.userModel.findById(id).select({ password: 0, verification_token: 0, forgotPasswordToken: 0 }).exec();
    
    return { ...profile, galleries, user_info: user };
  }

  async updateProfile(mongoUserId: string, updateDto: UpdateProfileDto) {
    const profile = await this.getOrCreateProfile(mongoUserId);

    // Map fields
    const updateData: Partial<UserProfile> = {};
    if (updateDto.first_name) updateData.firstName = updateDto.first_name;
    if (updateDto.last_name) updateData.lastName = updateDto.last_name;
    if (updateDto.full_name) updateData.fullName = updateDto.full_name;
    if (updateDto.gender) updateData.gender = updateDto.gender;
    if (updateDto.date_of_birth) updateData.dateOfBirth = new Date(updateDto.date_of_birth);
    if (updateDto.bio) updateData.bio = updateDto.bio;
    if (updateDto.city) updateData.city = updateDto.city;
    if (updateDto.country) updateData.country = updateDto.country;
    if (updateDto.visibility) updateData.visibility = updateDto.visibility;
    if (updateDto.concert_artist !== undefined) updateData.concertArtist = updateDto.concert_artist;
    if (updateDto.link_facebook) updateData.linkFacebook = updateDto.link_facebook;
    if (updateDto.link_twitter) updateData.linkTwitter = updateDto.link_twitter;
    if (updateDto.link_instagram) updateData.linkInstagram = updateDto.link_instagram;
    if (updateDto.link_youtube) updateData.linkYoutube = updateDto.link_youtube;
    if (updateDto.link_website) updateData.linkWebsite = updateDto.link_website;

    await this.profileRepo.update(profile.id, updateData);
    return this.getProfile(mongoUserId);
  }

  async uploadProfileImage(mongoUserId: string, filename: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    
    if (profile.profileImg) {
      this.deleteLocalFile(profile.profileImg);
    }

    await this.profileRepo.update(profile.id, { profileImg: filename });
    return { profile_img: filename };
  }

  async uploadCoverImage(mongoUserId: string, filename: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    
    if (profile.profileCover) {
      this.deleteLocalFile(profile.profileCover);
    }

    await this.profileRepo.update(profile.id, { profileCover: filename });
    return { profile_cover: filename };
  }

  async removeProfileImage(mongoUserId: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    if (profile.profileImg) {
      this.deleteLocalFile(profile.profileImg);
      await this.profileRepo.update(profile.id, { profileImg: null });
    }
    return true;
  }

  async removeCoverImage(mongoUserId: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    if (profile.profileCover) {
      this.deleteLocalFile(profile.profileCover);
      await this.profileRepo.update(profile.id, { profileCover: null });
    }
    return true;
  }

  async addGalleryItem(mongoUserId: string, title: string, filename: string, status?: any) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    
    const gallery = this.galleryRepo.create({
      profileId: profile.id,
      title,
      mediaUrl: filename,
      status: status || 'active',
    });
    
    await this.galleryRepo.save(gallery);
    return gallery;
  }

  async removeGalleryItem(mongoUserId: string, galleryId: string) {
    const profile = await this.getOrCreateProfile(mongoUserId);
    const gallery = await this.galleryRepo.findOne({ where: { id: galleryId, profileId: profile.id } });
    
    if (!gallery) {
      throw new NotFoundException(MESSAGES.NOT_FOUND);
    }

    this.deleteLocalFile(gallery.mediaUrl);
    await this.galleryRepo.remove(gallery);
    return true;
  }

  async checkUsername(username: string) {
    const user = await this.userModel.findOne({ username });
    if (user) {
      throw new BadRequestException(MESSAGES.USERNAME_EXISTS);
    }
    return { message: MESSAGES.USERNAME_AVAILABLE };
  }

  private deleteLocalFile(filename: string) {
    // Basic search across upload dirs
    const dirs = ['profile-images', 'cover-images', 'gallery'];
    for (const d of dirs) {
      const p = path.join(__dirname, '..', '..', '..', 'uploads', d, filename);
      if (fs.existsSync(p)) {
        try {
          fs.unlinkSync(p);
        } catch(e) { /* ignore */ }
      }
    }
  }
}
