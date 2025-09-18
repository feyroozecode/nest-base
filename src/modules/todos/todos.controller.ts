import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';

import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { QueryTodosDto } from './dto/query-todos.dto';
import { BulkActionDto } from './dto/bulk-action.dto';
import { JwtAuthGuard } from '@shared/guards/jwt-auth.guard';
import { TodoPriority } from '@database/schemas/todo.schema';

@ApiTags('Todos')
@Controller('todos')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle tâche' })
  @ApiResponse({
    status: 201,
    description: 'Tâche créée avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Tâche créée avec succès' },
        data: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            completed: { type: 'boolean' },
            priority: { type: 'string' },
            dueDate: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            userId: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
      },
    },
  })
  async create(@Body() createTodoDto: CreateTodoDto, @Request() req) {
    const todo = await this.todosService.create(createTodoDto, req.user.userId);
    return {
      success: true,
      message: 'Tâche créée avec succès',
      data: todo,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer la liste des tâches de l\'utilisateur' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'completed', required: false, type: Boolean })
  @ApiQuery({ name: 'priority', required: false, enum: TodoPriority })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['asc', 'desc'] })
  @ApiQuery({ name: 'tags', required: false, type: [String] })
  @ApiQuery({ name: 'dueDateFrom', required: false, type: String })
  @ApiQuery({ name: 'dueDateTo', required: false, type: String })
  @ApiResponse({
    status: 200,
    description: 'Liste des tâches récupérée avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            todos: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  completed: { type: 'boolean' },
                  priority: { type: 'string' },
                  dueDate: { type: 'string' },
                  tags: { type: 'array', items: { type: 'string' } },
                  createdAt: { type: 'string' },
                  updatedAt: { type: 'string' },
                },
              },
            },
            pagination: {
              type: 'object',
              properties: {
                current: { type: 'number' },
                pages: { type: 'number' },
                total: { type: 'number' },
                limit: { type: 'number' },
              },
            },
          },
        },
      },
    },
  })
  async findAll(@Query() queryDto: QueryTodosDto, @Request() req) {
    const result = await this.todosService.findAll(req.user.userId, queryDto);
    return {
      success: true,
      data: result,
    };
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des tâches de l\'utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Statistiques récupérées avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            totalTodos: { type: 'number' },
            completedTodos: { type: 'number' },
            pendingTodos: { type: 'number' },
            urgentTodos: { type: 'number' },
            overdueTodos: { type: 'number' },
            completionRate: { type: 'number' },
            priorityStats: { type: 'object' },
          },
        },
      },
    },
  })
  async getStats(@Request() req) {
    const stats = await this.todosService.getUserStats(req.user.userId);
    return {
      success: true,
      data: stats,
    };
  }

  @Get('recent')
  @ApiOperation({ summary: 'Récupérer l\'activité récente des tâches' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Activité récente récupérée avec succès',
  })
  async getRecentActivity(@Query('limit') limit: number = 10, @Request() req) {
    const recentTodos = await this.todosService.getRecentActivity(
      req.user.userId,
      limit,
    );
    return {
      success: true,
      data: recentTodos,
    };
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des tâches' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 5 })
  @ApiResponse({
    status: 200,
    description: 'Résultats de recherche récupérés avec succès',
  })
  async searchTodos(
    @Query('q') searchTerm: string,
    @Query('limit') limit: number = 5,
    @Request() req,
  ) {
    const todos = await this.todosService.searchTodos(
      req.user.userId,
      searchTerm,
      limit,
    );
    return {
      success: true,
      data: todos,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une tâche par son ID' })
  @ApiParam({ name: 'id', description: 'ID de la tâche' })
  @ApiResponse({
    status: 200,
    description: 'Tâche trouvée',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            completed: { type: 'boolean' },
            priority: { type: 'string' },
            dueDate: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            userId: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Tâche non trouvée',
  })
  async findOne(@Param('id') id: string, @Request() req) {
    const todo = await this.todosService.findById(id, req.user.userId);
    return {
      success: true,
      data: todo,
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une tâche' })
  @ApiParam({ name: 'id', description: 'ID de la tâche' })
  @ApiResponse({
    status: 200,
    description: 'Tâche mise à jour avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Tâche mise à jour avec succès' },
        data: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            completed: { type: 'boolean' },
            priority: { type: 'string' },
            dueDate: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
            updatedAt: { type: 'string' },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Tâche non trouvée',
  })
  async update(
    @Param('id') id: string,
    @Body() updateTodoDto: UpdateTodoDto,
    @Request() req,
  ) {
    const todo = await this.todosService.update(id, updateTodoDto, req.user.userId);
    return {
      success: true,
      message: 'Tâche mise à jour avec succès',
      data: todo,
    };
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Basculer le statut de completion d\'une tâche' })
  @ApiParam({ name: 'id', description: 'ID de la tâche' })
  @ApiResponse({
    status: 200,
    description: 'Statut de la tâche modifié avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Statut de la tâche modifié avec succès' },
        data: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            completed: { type: 'boolean' },
            completedAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
      },
    },
  })
  async toggleCompleted(@Param('id') id: string, @Request() req) {
    const todo = await this.todosService.toggleCompleted(id, req.user.userId);
    return {
      success: true,
      message: 'Statut de la tâche modifié avec succès',
      data: todo,
    };
  }

  @Post('bulk/update')
  @ApiOperation({ summary: 'Mettre à jour plusieurs tâches en lot' })
  @ApiResponse({
    status: 200,
    description: 'Tâches mises à jour avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Tâches mises à jour avec succès' },
        data: {
          type: 'object',
          properties: {
            modifiedCount: { type: 'number' },
          },
        },
      },
    },
  })
  async bulkUpdate(@Body() bulkActionDto: BulkActionDto, @Request() req) {
    const result = await this.todosService.bulkUpdate(
      bulkActionDto.ids,
      bulkActionDto.updateData,
      req.user.userId,
    );
    return {
      success: true,
      message: 'Tâches mises à jour avec succès',
      data: result,
    };
  }

  @Delete('bulk')
  @ApiOperation({ summary: 'Supprimer plusieurs tâches en lot' })
  @ApiResponse({
    status: 200,
    description: 'Tâches supprimées avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Tâches supprimées avec succès' },
        data: {
          type: 'object',
          properties: {
            deletedCount: { type: 'number' },
          },
        },
      },
    },
  })
  async bulkDelete(@Body() bulkActionDto: Pick<BulkActionDto, 'ids'>, @Request() req) {
    const result = await this.todosService.bulkDelete(
      bulkActionDto.ids,
      req.user.userId,
    );
    return {
      success: true,
      message: 'Tâches supprimées avec succès',
      data: result,
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une tâche' })
  @ApiParam({ name: 'id', description: 'ID de la tâche' })
  @ApiResponse({
    status: 200,
    description: 'Tâche supprimée avec succès',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Tâche supprimée avec succès' },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Tâche non trouvée',
  })
  async remove(@Param('id') id: string, @Request() req) {
    await this.todosService.remove(id, req.user.userId);
    return {
      success: true,
      message: 'Tâche supprimée avec succès',
    };
  }
}