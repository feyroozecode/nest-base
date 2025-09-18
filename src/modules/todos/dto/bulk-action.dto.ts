import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateTodoDto } from './update-todo.dto';

export class BulkActionDto {
  @ApiProperty({
    description: 'Liste des IDs des tâches à modifier',
    example: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  ids: string[];

  @ApiProperty({
    description: 'Données à mettre à jour pour toutes les tâches sélectionnées',
    required: false,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateTodoDto)
  updateData?: Partial<UpdateTodoDto>;
}