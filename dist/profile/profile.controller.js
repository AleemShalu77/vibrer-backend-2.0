"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const profile_service_1 = require("./profile.service");
const update_profile_dto_1 = require("./dto/update-profile.dto");
const gallery_dto_1 = require("./dto/gallery.dto");
const check_username_dto_1 = require("./dto/check-username.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const upload_config_1 = require("../upload/upload.config");
let ProfileController = class ProfileController {
    profileService;
    constructor(profileService) {
        this.profileService = profileService;
    }
    async getProfile(req) {
        const profile = await this.profileService.getProfile(req.user.userId);
        return { message: 'Data Show Successfully', result: profile };
    }
    async getProfileById(id) {
        const profile = await this.profileService.getProfileById(id);
        return { message: 'Data Show Successfully', result: profile };
    }
    async updateProfile(req, updateDto) {
        const profile = await this.profileService.updateProfile(req.user.userId, updateDto);
        return { message: 'Record Updated Successfully', result: profile };
    }
    async uploadProfileImage(req, file) {
        if (!file)
            throw new common_1.BadRequestException('File is required');
        const result = await this.profileService.uploadProfileImage(req.user.userId, file.filename);
        return { message: 'File uploaded successfully', result };
    }
    async uploadCoverImage(req, file) {
        if (!file)
            throw new common_1.BadRequestException('File is required');
        const result = await this.profileService.uploadCoverImage(req.user.userId, file.filename);
        return { message: 'File uploaded successfully', result };
    }
    async removeProfileImage(req) {
        await this.profileService.removeProfileImage(req.user.userId);
        return { message: 'Record deleted Successfully', result: null };
    }
    async removeCoverImage(req) {
        await this.profileService.removeCoverImage(req.user.userId);
        return { message: 'Record deleted Successfully', result: null };
    }
    async addGalleryItem(req, galleryDto, file) {
        if (!file)
            throw new common_1.BadRequestException('File is required');
        const result = await this.profileService.addGalleryItem(req.user.userId, galleryDto.title, file.filename, galleryDto.status);
        return { message: 'Record Created Successfully', result };
    }
    async removeGalleryItem(req, galleryId) {
        await this.profileService.removeGalleryItem(req.user.userId, galleryId);
        return { message: 'Record deleted Successfully', result: null };
    }
    async checkUsername(dto) {
        const result = await this.profileService.checkUsername(dto.username);
        return { message: result.message, result: null };
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "getProfileById", null);
__decorate([
    (0, common_1.Patch)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_profile_dto_1.UpdateProfileDto]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Post)('upload-profile-image'),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, upload_config_1.createMulterOptions)('profile-images'))),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "uploadProfileImage", null);
__decorate([
    (0, common_1.Post)('upload-cover-image'),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, upload_config_1.createMulterOptions)('cover-images'))),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "uploadCoverImage", null);
__decorate([
    (0, common_1.Delete)('remove-profile-image'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "removeProfileImage", null);
__decorate([
    (0, common_1.Delete)('remove-cover-image'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "removeCoverImage", null);
__decorate([
    (0, common_1.Post)('gallery'),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({ schema: { type: 'object', properties: { title: { type: 'string' }, status: { type: 'string' }, file: { type: 'string', format: 'binary' } } } }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', (0, upload_config_1.createMulterOptions)('gallery'))),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, gallery_dto_1.CreateGalleryDto, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "addGalleryItem", null);
__decorate([
    (0, common_1.Delete)('gallery/:galleryId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('galleryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "removeGalleryItem", null);
__decorate([
    (0, common_1.Post)('check-username'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [check_username_dto_1.CheckUsernameDto]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "checkUsername", null);
exports.ProfileController = ProfileController = __decorate([
    (0, swagger_1.ApiTags)('Profile'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('api/profile'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map