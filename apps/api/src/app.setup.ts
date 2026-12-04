import { type INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { API_PREFIX } from '@ptm/shared';
import type { EnvironmentVariables } from './config/env.validation.js';

/**
 * Cross-cutting HTTP configuration shared by the running server (main.ts) and
 * the end-to-end tests, so tests exercise the same prefix, validation and CORS.
 */
export function setupApp(app: INestApplication): void {
  const config = app.get<ConfigService<EnvironmentVariables, true>>(ConfigService);

  app.setGlobalPrefix(API_PREFIX);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors({
    origin: config.get('CORS_ORIGINS', { infer: true }),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  // Run onModuleDestroy / onApplicationShutdown hooks (e.g. closing the
  // MongoDB connection) when the process receives SIGTERM or SIGINT.
  app.enableShutdownHooks();
}
