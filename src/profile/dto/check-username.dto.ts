import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckUsernameDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'Username is required' })
  @IsString()
  username: string;
}
