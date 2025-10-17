import {
  IsDefined,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  @IsDefined()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  @IsDefined()
  email: string;

  @IsInt()
  @IsNotEmpty()
  @IsDefined()
  age: number;

  @IsEnum(['admin', 'moderator', 'user'])
  @IsNotEmpty()
  @IsDefined()
  role: 'admin' | 'moderator' | 'user';
}
