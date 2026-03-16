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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gallery = exports.GalleryStatus = void 0;
const typeorm_1 = require("typeorm");
const user_profile_entity_1 = require("./user-profile.entity");
var GalleryStatus;
(function (GalleryStatus) {
    GalleryStatus["ACTIVE"] = "active";
    GalleryStatus["INACTIVE"] = "inactive";
    GalleryStatus["DISABLED"] = "disabled";
})(GalleryStatus || (exports.GalleryStatus = GalleryStatus = {}));
let Gallery = class Gallery {
    id;
    profile;
    profileId;
    title;
    mediaUrl;
    status;
    createdAt;
    updatedAt;
};
exports.Gallery = Gallery;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Gallery.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_profile_entity_1.UserProfile, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'profile_id' }),
    __metadata("design:type", user_profile_entity_1.UserProfile)
], Gallery.prototype, "profile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'profile_id' }),
    __metadata("design:type", String)
], Gallery.prototype, "profileId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Gallery.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'media_url' }),
    __metadata("design:type", String)
], Gallery.prototype, "mediaUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: GalleryStatus, default: GalleryStatus.ACTIVE }),
    __metadata("design:type", String)
], Gallery.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Gallery.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Gallery.prototype, "updatedAt", void 0);
exports.Gallery = Gallery = __decorate([
    (0, typeorm_1.Entity)('galleries')
], Gallery);
//# sourceMappingURL=gallery.entity.js.map