import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEnum, IsBoolean, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { UserRole } from '@database/schemas/user.schema';

export class QueryUsersDto {
  @ApiProperty({
    description: 'Numéro de page',
    example: 1,
    required: false,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'La page doit être un nombre' })
  @Min(1, { message: 'La page doit être supérieure à 0' })
  page?: number = 1;

  @ApiProperty({
    description: 'Nombre d\'éléments par page',
    example: 10,
    required: false,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'La limite doit être un nombre' })
  @Min(1, { message: 'La limite doit être supérieure à 0' })
  limit?: number = 10;

  @ApiProperty({
    description: 'Terme de recherche (nom, prénom ou email)',
    example: 'john',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({
    description: 'Filtrer par rôle',
    enum: UserRole,
    required: false,
  })
  @IsOptional()
  @IsEnum(UserRole, { message: 'Le rôle doit être user ou admin' })
  role?: UserRole;

  @ApiProperty({
    description: 'Filtrer par statut actif',
    example: true,
    required: false,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({
    description: 'Champ de tri',
    example: 'createdAt',
    required: false,
    enum: ['firstName', 'lastName', 'email', 'createdAt', 'updatedAt'],
  })
  @IsOptional()
  @IsString()
  @IsEnum(['firstName', 'lastName', 'email', 'createdAt', 'updatedAt'], {
    message: 'Le champ de tri doit être firstName, lastName, email, createdAt ou updatedAt',
  })
  sortBy?: string = 'createdAt';

  @ApiProperty({
    description: 'Ordre de tri',
    example: 'desc',
    required: false,
    enum: ['asc', 'desc'],
  })
  @IsOptional()
  @IsString()
  @IsEnum(['asc', 'desc'], { message: 'L\'ordre de tri doit être asc ou desc' })
  sortOrder?: 'asc' | 'desc' = 'desc';
}