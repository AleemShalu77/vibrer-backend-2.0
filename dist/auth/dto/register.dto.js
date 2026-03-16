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
exports.RegisterDto = void 0;
const class_validator_1 = require("class-validator");
const match_decorator_1 = require("../../common/decorators/match.decorator");
const swagger_1 = require("@nestjs/swagger");
class RegisterDto {
    email;
    password;
    confirm_password;
    user_type;
}
exports.RegisterDto = RegisterDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The email address of the user' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email address is required' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Must be a valid email address' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Password, minimum 6 characters' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Password is required' }),
    (0, class_validator_1.MinLength)(6, { message: 'Password must be longer than or equal to 6 characters' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Must match password' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Confirm password is required' }),
    (0, match_decorator_1.Match)('password', { message: 'Password and confirm password did not match' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "confirm_password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['Artist', 'Fan'] }),
    (0, class_validator_1.IsNotEmpty)({ message: 'User type is required' }),
    (0, class_validator_1.IsEnum)(['Artist', 'Fan'], { message: 'User type must be either Artist or Fan' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "user_type", void 0);
//# sourceMappingURL=register.dto.js.map