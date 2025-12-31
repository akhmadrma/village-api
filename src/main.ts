import { NestFactory } from '@nestjs/core';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { AppModule } from './app.module';
import { HttpExceptionFilter, PrismaExceptionFilter } from './common/filters';
import { LoggingInterceptor } from './common/interceptors';
import { LoggerService } from '@nestjs/common';
import { AppLogger } from './common';

// Webpack HMR type declaration
declare const module: {
  hot?: {
    accept: () => void;
    dispose: (callback: () => void) => void;
  };
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // Get Winston logger from DI
  const logger: LoggerService = app.get(WINSTON_MODULE_NEST_PROVIDER);
  app.useLogger(new AppLogger(logger));

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter(logger));

  // Register Prisma exception filter (before HttpExceptionFilter)
  app.useGlobalFilters(
    new PrismaExceptionFilter(app.get(WINSTON_MODULE_NEST_PROVIDER)),
  );

  // Global logging interceptor
  app.useGlobalInterceptors(new LoggingInterceptor(logger));

  // Enable CORS
  app.enableCors();

  // Global prefix
  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3000;
  await app.listen(port);
  if (module.hot) {
    module.hot.accept();
    module.hot.dispose(() => void app.close());
  }

  logger.log(
    `Application is running on: http://localhost:${port}/api`,
    'Bootstrap',
  );
}

bootstrap();
