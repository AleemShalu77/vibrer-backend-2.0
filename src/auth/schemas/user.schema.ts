import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, enum: ['Artist', 'Fan'] })
  user_type: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password?: string;

  @Prop()
  username?: string;

  @Prop({ required: true, default: false })
  verification: boolean;

  @Prop()
  verification_token?: string;

  @Prop({ type: Object, default: {} })
  forgotPasswordToken?: {
    token: string;
    expiresAt: Date;
  };

  @Prop({ required: true, default: 'active', enum: ['active', 'inactive', 'disabled'] })
  status: string;
  
  // Storing profile _id here could be useful but we mostly lookup via PG
  // Or just use Mongoose ID everywhere
}

export const UserSchema = SchemaFactory.createForClass(User);
