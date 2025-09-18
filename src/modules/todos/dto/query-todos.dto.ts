import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsEnum,
  IsBoolean,
  IsNumber,
  Min,
  IsDateString,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { TodoPriority } from '@database/schemas/todo.schema';

export class QueryTodosDto {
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
    description: 'Terme de recherche (titre ou description)',
    example: 'projet',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({
    description: 'Filtrer par statut de completion',
    example: false,
    required: false,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  completed?: boolean;

  @ApiProperty({
    description: 'Filtrer par priorité',
    enum: TodoPriority,
    required: false,
  })
  @IsOptional()
  @IsEnum(TodoPriority, {
    message: 'La priorité doit être low, medium, high ou urgent',
  })
  priority?: TodoPriority;

  @ApiProperty({
    description: 'Champ de tri',
    example: 'createdAt',
    required: false,
    enum: ['title', 'priority', 'dueDate', 'createdAt', 'updatedAt', 'completed'],
  })
  @IsOptional()
  @IsString()
  @IsEnum(['title', 'priority', 'dueDate', 'createdAt', 'updatedAt', 'completed'], {
    message: 'Le champ de tri doit être title, priority, dueDate, createdAt, updatedAt ou completed',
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

  @ApiProperty({
    description: 'Filtrer par tags',
    example: ['travail', 'urgent'],
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiProperty({
    description: 'Date d\'échéance minimale (filtre)',
    example: '2024-01-01T00:00:00.000Z',
    required: false,
  })
  @IsOptional()
  @IsDateString({}, { message: 'La date de début doit être une date valide' })
  dueDateFrom?: string;

  @ApiProperty({
    description: 'Date d\échéance maximale (filtre)',
    example: '2024-12-31T23:59:59.000Z',
    required: false,
  })
  @IsOptional()
  @IsDateString({}, { message: 'La date de fin doit être une date valide' })
  dueDateTo?: string;
}