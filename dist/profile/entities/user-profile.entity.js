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
exports.UserProfile = exports.Visibility = exports.Gender = void 0;
const typeorm_1 = require("typeorm");
var Gender;
(function (Gender) {
    Gender["MALE"] = "Male";
    Gender["FEMALE"] = "Female";
    Gender["OTHER"] = "Other";
})(Gender || (exports.Gender = Gender = {}));
var Visibility;
(function (Visibility) {
    Visibility["PUBLIC"] = "Public";
    Visibility["PRIVATE"] = "Private";
})(Visibility || (exports.Visibility = Visibility = {}));
let UserProfile = class UserProfile {
    id;
    mongoUserId;
    firstName;
    lastName;
    fullName;
    gender;
    dateOfBirth;
    bio;
    city;
    country;
    profileImg;
    profileCover;
    visibility;
    concertArtist;
    linkFacebook;
    linkTwitter;
    linkInstagram;
    linkYoutube;
    linkWebsite;
    createdAt;
    updatedAt;
};
exports.UserProfile = UserProfile;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], UserProfile.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'mongo_user_id', unique: true }),
    __metadata("design:type", String)
], UserProfile.prototype, "mongoUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'first_name', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'last_name', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'full_name', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "fullName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: Gender, nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "gender", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'date_of_birth', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "dateOfBirth", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "bio", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'profile_img', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "profileImg", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'profile_cover', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "profileCover", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: Visibility, default: Visibility.PUBLIC }),
    __metadata("design:type", String)
], UserProfile.prototype, "visibility", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'concert_artist', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], UserProfile.prototype, "concertArtist", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'link_facebook', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "linkFacebook", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'link_twitter', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "linkTwitter", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'link_instagram', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "linkInstagram", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'link_youtube', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "linkYoutube", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'link_website', nullable: true }),
    __metadata("design:type", Object)
], UserProfile.prototype, "linkWebsite", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], UserProfile.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], UserProfile.prototype, "updatedAt", void 0);
exports.UserProfile = UserProfile = __decorate([
    (0, typeorm_1.Entity)('user_profiles')
], UserProfile);
//# sourceMappingURL=user-profile.entity.js.map