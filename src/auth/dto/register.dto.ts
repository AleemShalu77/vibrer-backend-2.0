import { IsEmail, IsNotEmpty, IsEnum, MinLength } from 'class-validator';
import { Match } from '../../common/decorators/match.decorator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'The email address of the user' })
  @IsNotEmpty({ message: 'Email address is required' })
  @IsEmail({}, { message: 'Must be a valid email address' })
  email: string;

  @ApiProperty({ description: 'Password, minimum 6 characters' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be longer than or equal to 6 characters' })
  password: string;

  @ApiProperty({ description: 'Must match password' })
  @IsNotEmpty({ message: 'Confirm password is required' })
  @Match('password', { message: 'Password and confirm password did not match' })
  confirm_password: string;

  @ApiProperty({ enum: ['Artist', 'Fan'] })
  @IsNotEmpty({ message: 'User type is required' })
  @IsEnum(['Artist', 'Fan'], { message: 'User type must be either Artist or Fan' })
  user_type: string;
}
