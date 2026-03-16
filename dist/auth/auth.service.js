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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const crypto = __importStar(require("crypto"));
const user_schema_1 = require("./schemas/user.schema");
const messages_1 = require("../common/constants/messages");
const mail_service_1 = require("../mail/mail.service");
let AuthService = class AuthService {
    userModel;
    jwtService;
    mailService;
    constructor(userModel, jwtService, mailService) {
        this.userModel = userModel;
        this.jwtService = jwtService;
        this.mailService = mailService;
    }
    async register(registerDto) {
        const { password, user_type } = registerDto;
        const email = registerDto.email.toLowerCase();
        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.ALREADY_EXISTS);
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const newUser = new this.userModel({
            email,
            password: hashedPassword,
            user_type,
            verification: false,
            verification_token: verificationToken,
            status: 'active'
        });
        await newUser.save();
        try {
            await this.mailService.sendVerificationEmail(email, verificationToken);
        }
        catch {
            await newUser.deleteOne();
            throw new common_1.InternalServerErrorException(messages_1.MESSAGES.EMAIL_ERROR);
        }
        return newUser;
    }
    async login(loginDto) {
        const password = loginDto.password;
        const email = loginDto.email.toLowerCase();
        const user = await this.userModel.findOne({ email });
        if (!user || user.status === 'deleted') {
            throw new common_1.BadRequestException(messages_1.MESSAGES.USER_NOT_FOUND);
        }
        if (!user.password) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.INVALID_CREDENTIALS);
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.INVALID_CREDENTIALS);
        }
        const payload = { email: user.email, sub: user._id, user_type: user.user_type, verification: user.verification };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                _id: user._id,
                email: user.email,
                user_type: user.user_type,
                verification: user.verification,
                status: user.status
            }
        };
    }
    async forgotPassword(forgotPasswordDto) {
        const email = forgotPasswordDto.email.toLowerCase();
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new common_1.NotFoundException(messages_1.MESSAGES.USER_NOT_FOUND);
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 3600000);
        await this.userModel.updateOne({ _id: user._id }, {
            $set: {
                forgotPasswordToken: {
                    token: resetToken,
                    expiresAt,
                },
            },
        });
        try {
            await this.mailService.sendForgotPasswordEmail(email, resetToken);
        }
        catch {
            await this.userModel.updateOne({ _id: user._id }, { $unset: { forgotPasswordToken: 1 } });
            throw new common_1.InternalServerErrorException(messages_1.MESSAGES.EMAIL_ERROR);
        }
        return { message: messages_1.MESSAGES.RESET_LINK_SENT };
    }
    async resetPassword(resetPasswordDto) {
        const { token, password } = resetPasswordDto;
        const user = await this.userModel.findOne({
            'forgotPasswordToken.token': token,
            'forgotPasswordToken.expiresAt': { $gt: new Date() },
        });
        if (!user) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.INVALID_TOKEN);
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        await this.userModel.updateOne({ _id: user._id }, {
            $set: { password: hashedPassword },
            $unset: { forgotPasswordToken: 1 },
        });
        return { message: messages_1.MESSAGES.RESET_SUCCESS };
    }
    async verifyEmail(verifyEmailDto) {
        const { token } = verifyEmailDto;
        const user = await this.userModel.findOne({ verification_token: token });
        if (!user) {
            throw new common_1.BadRequestException(messages_1.MESSAGES.INVALID_TOKEN);
        }
        await this.userModel.updateOne({ _id: user._id }, {
            $set: { verification: true },
            $unset: { verification_token: 1 },
        });
        return { message: messages_1.MESSAGES.ACCOUNT_VERIFIED };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        jwt_1.JwtService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map