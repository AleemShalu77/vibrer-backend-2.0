import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { MulterModule } from '@nestjs/platform-express';

import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { UserProfile } from './entities/user-profile.entity';
import { Gallery } from './entities/gallery.entity';
import { User, UserSchema } from '../auth/schemas/user.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserProfile, Gallery]),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    MulterModule.register({}),
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
