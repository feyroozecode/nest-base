import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Application')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Vérification de l\'état de l\'application' })
  @ApiResponse({
    status: 200,
    description: 'Application opérationnelle',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'NestJS Boilerplate API is running!' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        version: { type: 'string', example: '1.0.0' },
      },
    },
  })
  getHello() {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Vérification de santé de l\'application' })
  @ApiResponse({
    status: 200,
    description: 'État de santé de l\'application',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        status: { type: 'string', example: 'healthy' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        uptime: { type: 'number', example: 12345 },
        memory: {
          type: 'object',
          properties: {
            used: { type: 'number', example: 50331648 },
            total: { type: 'number', example: 67108864 },
          },
        },
      },
    },
  })
  getHealth() {
    return this.appService.getHealth();
  }
}