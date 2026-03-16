"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const user_profile_entity_1 = require("./entities/user-profile.entity");
const gallery_entity_1 = require("./entities/gallery.entity");
const messages_1 = require("../common/constants/messages");
const user_schema_1 = require("../auth/schemas/user.schema");
let ProfileService = class ProfileService {
    profileRepo;
    galleryRepo;
    userModel;
    constructor(profileRepo, galleryRepo, userModel) {
        this.profileRepo = profileRepo;
        this.galleryRepo = galleryRepo;
        this.userModel = userModel;
    }
    async getOrCreateProfile(mongoUserId) {
        let profile = await this.profileRepo.findOne({ where: { mongoUserId } });
        if (!profile) {
            profile = this.profileRepo.create({ mongoUserId });
            await this.profileRepo.save(profile);
        }
        return profile;
    }
    async getProfile(mongoUserId) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        const galleries = await this.galleryRepo.find({ where: { profileId: profile.id } });
        const user = await this.userModel.findById(mongoUserId).select({ password: 0, verification_token: 0, forgotPasswordToken: 0 }).exec();
        return { ...profile, galleries, user_info: user };
    }
    async getProfileById(id) {
        const profile = await this.profileRepo.findOne({ where: { mongoUserId: id } });
        if (!profile)
            throw new common_1.NotFoundException(messages_1.MESSAGES.NOT_FOUND);
        const galleries = await this.galleryRepo.find({ where: { profileId: profile.id } });
        const user = await this.userModel.findById(id).select({ password: 0, verification_token: 0, forgotPasswordToken: 0 }).exec();
        return { ...profile, galleries, user_info: user };
    }
    async updateProfile(mongoUserId, updateDto) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        const updateData = {};
        if (updateDto.first_name)
            updateData.firstName = updateDto.first_name;
        if (updateDto.last_name)
            updateData.lastName = updateDto.last_name;
        if (updateDto.full_name)
            updateData.fullName = updateDto.full_name;
        if (updateDto.gender)
            updateData.gender = updateDto.gender;
        if (updateDto.date_of_birth)
            updateData.dateOfBirth = new Date(updateDto.date_of_birth);
        if (updateDto.bio)
            updateData.bio = updateDto.bio;
        if (updateDto.city)
            updateData.city = updateDto.city;
        if (updateDto.country)
            updateData.country = updateDto.country;
        if (updateDto.visibility)
            updateData.visibility = updateDto.visibility;
        if (updateDto.concert_artist !== undefined)
            updateData.concertArtist = updateDto.concert_artist;
        if (updateDto.link_facebook)
            updateData.linkFacebook = updateDto.link_facebook;
        if (updateDto.link_twitter)
            updateData.linkTwitter = updateDto.link_twitter;
        if (updateDto.link_instagram)
            updateData.linkInstagram = updateDto.link_instagram;
        if (updateDto.link_youtube)
            updateData.linkYoutube = updateDto.link_youtube;
        if (updateDto.link_website)
            updateData.linkWebsite = updateDto.link_website;
        await this.profileRepo.update(profile.id, updateData);
        return this.getProfile(mongoUserId);
    }
    async uploadProfileImage(mongoUserId, filename) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        if (profile.profileImg) {
            this.deleteLocalFile(profile.profileImg);
        }
        await this.profileRepo.update(profile.id, { profileImg: filename });
        return { profile_img: filename };
    }
    async uploadCoverImage(mongoUserId, filename) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        if (profile.profileCover) {
            this.deleteLocalFile(profile.profileCover);
        }
        await this.profileRepo.update(profile.id, { profileCover: filename });
        return { profile_cover: filename };
    }
    async removeProfileImage(mongoUserId) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        if (profile.profileImg) {
            this.deleteLocalFile(profile.profileImg);
            await this.profileRepo.update(profile.id, { profileImg: null });
        }
        return true;
    }
    async removeCoverImage(mongoUserId) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        if (profile.profileCover) {
            this.deleteLocalFile(profile.profileCover);
            await this.profileRepo.update(profile.id, { profileCover: null });
        }
        return true;
    }
    async addGalleryItem(mongoUserId, title, filename, status) {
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
    async removeGalleryItem(mongoUserId, galleryId) {
        const profile = await this.getOrCreateProfile(mongoUserId);
        const gallery = await this.galleryRepo.findOne({ where: { id: galleryId, profileId: profile.id } });
        if (!gallery) {
            throw new common_1.NotFoundException(messages_1.MESSAGES.NOT_FOUND);
        }
        this.deleteLocalFile(gallery.mediaUrl);
        await this.galleryRepo.remove(gallery);
        return true;
    }
    async checkUsername(username) {
        const user = await this.userModel.findOne({ username });
        if (user) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.USERNAME_EXISTS);
        }
        return { message: messages_1.MESSAGES.USERNAME_AVAILABLE };
    }
    deleteLocalFile(filename) {
        const dirs = ['profile-images', 'cover-images', 'gallery'];
        for (const d of dirs) {
            const p = path.join(__dirname, '..', '..', '..', 'uploads', d, filename);
            if (fs.existsSync(p)) {
                try {
                    fs.unlinkSync(p);
                }
                catch (e) { }
            }
        }
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_profile_entity_1.UserProfile)),
    __param(1, (0, typeorm_1.InjectRepository)(gallery_entity_1.Gallery)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        mongoose_2.Model])
], ProfileService);
//# sourceMappingURL=profile.service.js.map