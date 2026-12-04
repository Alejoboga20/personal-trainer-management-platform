import { ConsoleLogger, Logger, type LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { API_PREFIX } from '@ptm/shared';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';
import { LOG_LEVELS, type EnvironmentVariables } from './config/env.validation.js';

const SWAGGER_PATH = 'api/docs';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get<ConfigService<EnvironmentVariables, true>>(ConfigService);

  // LOG_LEVELS is ordered from most to least severe: print the configured level and above.
  const level = config.get('LOG_LEVEL', { infer: true });
  const logLevels: LogLevel[] = LOG_LEVELS.slice(0, LOG_LEVELS.indexOf(level) + 1);
  app.useLogger(new ConsoleLogger({ logLevels }));

  setupApp(app);

  if (config.get('SWAGGER_ENABLED', { infer: true })) {
    const document = SwaggerModule.createDocument(
      app,
      new DocumentBuilder()
        .setTitle('Personal Trainer Management Platform API')
        .setVersion('v1')
        .build(),
    );
    SwaggerModule.setup(SWAGGER_PATH, app, document);
  }

  const host = config.get('HOST', { infer: true });
  const port = config.get('PORT', { infer: true });
  await app.listen(port, host);

  const logger = new Logger('Bootstrap');
  const url = `http://${host}:${port}`;
  logger.log(`API listening on ${url}/${API_PREFIX}`);
  if (config.get('SWAGGER_ENABLED', { infer: true })) {
    logger.log(`Swagger UI available at ${url}/${SWAGGER_PATH}`);
  }
}

await bootstrap();
