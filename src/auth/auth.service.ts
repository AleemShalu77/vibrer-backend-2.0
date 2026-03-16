import { Injectable, BadRequestException, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { User, UserDocument } from './schemas/user.schema';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { MESSAGES } from '../common/constants/messages';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { password, user_type } = registerDto;
    const email = registerDto.email.toLowerCase();

    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new BadRequestException(MESSAGES.ALREADY_EXISTS);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Generate verification token (mimicking generateRandomToken from original)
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
    } catch {
      await newUser.deleteOne();
      throw new InternalServerErrorException(MESSAGES.EMAIL_ERROR);
    }

    return newUser;
  }

  async login(loginDto: LoginDto) {
    const password = loginDto.password;
    const email = loginDto.email.toLowerCase();
    
    const user = await this.userModel.findOne({ email });
    if (!user || user.status === 'deleted') {
      throw new BadRequestException(MESSAGES.USER_NOT_FOUND);
    }

    if (!user.password) {
        throw new BadRequestException(MESSAGES.INVALID_CREDENTIALS);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new BadRequestException(MESSAGES.INVALID_CREDENTIALS);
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

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const email = forgotPasswordDto.email.toLowerCase();
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new NotFoundException(MESSAGES.USER_NOT_FOUND);
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 3600000); // 1 hour

    await this.userModel.updateOne(
      { _id: user._id },
      {
        $set: {
          forgotPasswordToken: {
            token: resetToken,
            expiresAt,
          },
        },
      },
    );

    try {
      await this.mailService.sendForgotPasswordEmail(email, resetToken);
    } catch {
      await this.userModel.updateOne(
        { _id: user._id },
        { $unset: { forgotPasswordToken: 1 } },
      );
      throw new InternalServerErrorException(MESSAGES.EMAIL_ERROR);
    }

    return { message: MESSAGES.RESET_LINK_SENT };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { token, password } = resetPasswordDto;

    const user = await this.userModel.findOne({
      'forgotPasswordToken.token': token,
      'forgotPasswordToken.expiresAt': { $gt: new Date() },
    });

    if (!user) {
      throw new BadRequestException(MESSAGES.INVALID_TOKEN);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await this.userModel.updateOne(
      { _id: user._id },
      {
        $set: { password: hashedPassword },
        $unset: { forgotPasswordToken: 1 },
      },
    );

    return { message: MESSAGES.RESET_SUCCESS };
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto) {
    const { token } = verifyEmailDto;

    const user = await this.userModel.findOne({ verification_token: token });

    if (!user) {
      throw new BadRequestException(MESSAGES.INVALID_TOKEN);
    }

    await this.userModel.updateOne(
      { _id: user._id },
      {
        $set: { verification: true },
        $unset: { verification_token: 1 },
      },
    );

    return { message: MESSAGES.ACCOUNT_VERIFIED };
  }
}
