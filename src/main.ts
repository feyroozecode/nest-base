import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import * as compression from 'compression';
import * as morgan from 'morgan';

import { AppModule } from './app.module';
import { HttpExceptionFilter } from '@shared/filters/http-exception.filter';
import { ResponseInterceptor } from '@shared/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Configuration de sécurité
  app.use(helmet());
  app.use(compression());
  
  // Configuration CORS
  app.enableCors({
    origin: configService.get('CORS_ORIGIN') || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // Middleware de logging
  if (configService.get('NODE_ENV') !== 'production') {
    app.use(morgan('dev'));
  } else {
    app.use(morgan('combined'));
  }

  // Préfixe global pour les routes API
  app.setGlobalPrefix('api/v1');

  // Configuration de la validation globale
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Filtres et intercepteurs globaux
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Configuration Swagger/OpenAPI
  if (configService.get('NODE_ENV') !== 'production') {
    const config = new DocumentBuilder()
      .setTitle(configService.get('APP_NAME') || 'NestJS Boilerplate')
      .setDescription(
        configService.get('APP_DESCRIPTION') ||
          'Un boilerplate moderne NestJS avec MongoDB et authentification JWT',
      )
      .setVersion(configService.get('APP_VERSION') || '1.0.0')
      .addBearerAuth()
      .addTag('Authentication', 'Endpoints d\'authentification')
      .addTag('Users', 'Gestion des utilisateurs')
      .addTag('Todos', 'Gestion des tâches')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }

  const port = configService.get('PORT') || 3000;
  await app.listen(port);

  console.log(`🚀 Application démarrée sur http://localhost:${port}`);
  console.log(`📚 Documentation API disponible sur http://localhost:${port}/api/docs`);
}

bootstrap().catch((error) => {
  console.error('❌ Erreur lors du démarrage de l\'application:', error);
  process.exit(1);
});