// dto/create-friend.dto.ts
import { IsString, IsNumber, IsOptional, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateFriendDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsOptional()
  age?: number;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString() // 或 @IsDate()
  @IsOptional()
  birthday?: string;

  @IsNumber()
  @IsOptional()
  sex?: number;

  @IsString()
  @IsOptional()
  hobby?: string;

  @IsString()
  @IsOptional()
  relationship?: string;

  @IsString()
  @IsOptional()
  remark?: string;
}
