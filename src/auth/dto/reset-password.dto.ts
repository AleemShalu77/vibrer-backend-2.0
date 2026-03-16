import { IsNotEmpty, MinLength } from 'class-validator';
import { Match } from '../../common/decorators/match.decorator';
import { ApiProperty } from '@nestjs/swagger';

export class ResetPasswordDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'Token is required' })
  token: string;

  @ApiProperty({ description: 'New password' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be longer than or equal to 6 characters' })
  password: string;

  @ApiProperty({ description: 'Retyped new password' })
  @IsNotEmpty({ message: 'Confirm password is required' })
  @Match('password', { message: 'Password and confirm password did not match' })
  confirm_password: string;
}
