import { ResourceType } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateResourceDto {
  @ApiProperty({ enum: ResourceType, enumName: 'ResourceType' })
  @IsEnum(ResourceType)
  type!: ResourceType;

  @ApiPropertyOptional({ minLength: 1, maxLength: 200 })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title?: string;

  @ApiProperty({ format: 'uri', maxLength: 2048 })
  @IsUrl({ require_tld: false })
  @MaxLength(2048)
  url!: string;
}
