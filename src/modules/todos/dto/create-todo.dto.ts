import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
  IsEnum,
  IsDateString,
  IsArray,
  ArrayMaxSize,
} from 'class-validator';
import { TodoPriority } from '@database/schemas/todo.schema';

export class CreateTodoDto {
  @ApiProperty({
    description: 'Titre de la tâche',
    example: 'Terminer le projet NestJS',
    minLength: 1,
    maxLength: 200,
  })
  @IsString()
  @MinLength(1, { message: 'Le titre est requis' })
  @MaxLength(200, { message: 'Le titre ne peut pas dépasser 200 caractères' })
  title: string;

  @ApiProperty({
    description: 'Description détaillée de la tâche',
    example: 'Finaliser l\'API REST avec authentification JWT et documentation Swagger',
    required: false,
    maxLength: 1000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: 'La description ne peut pas dépasser 1000 caractères' })
  description?: string;

  @ApiProperty({
    description: 'Priorité de la tâche',
    enum: TodoPriority,
    example: TodoPriority.MEDIUM,
    required: false,
  })
  @IsOptional()
  @IsEnum(TodoPriority, {
    message: 'La priorité doit être low, medium, high ou urgent',
  })
  priority?: TodoPriority;

  @ApiProperty({
    description: 'Date d\'échéance de la tâche',
    example: '2024-12-31T23:59:59.000Z',
    required: false,
  })
  @IsOptional()
  @IsDateString({}, { message: 'La date d\'échéance doit être une date valide' })
  dueDate?: Date;

  @ApiProperty({
    description: 'Tags associés à la tâche',
    example: ['travail', 'urgent', 'projet'],
    required: false,
    type: [String],
    maxItems: 10,
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10, { message: 'Vous ne pouvez pas avoir plus de 10 tags' })
  @IsString({ each: true })
  tags?: string[];
}