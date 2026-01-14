import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

// App
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Config
import { configuration, validate } from './config';

// Infrastructure
import { PrismaModule } from './infra/prisma';
import { RedisModule } from './infra/redis';
import { CacheModule } from './infra/cache';

// Common
import { LoggerModule } from './common/logger';

// Domain Modules
import { AuthModule } from './auth';
import { UsersModule } from './users';
import { PendudukModule } from './penduduk';
import { MonografiModule } from './monografi';
import { GeographModule } from './geograph';
import { PeristiwaModule } from './peristiwa/peristiwa.module';
import { SarprasModule } from './sarpras/sarpras.module';
import { DusunModule } from './dusun/dusun.module';
import { RukunWargaModule } from './rukun-warga/rukun-warga.module';
import { RukunTetanggaModule } from './rukun-tetangga/rukun-tetangga.module';
import { KewenanganModule } from './kewenangan/kewenangan.module';

@Module({
  imports: [
    // Configuration with Zod validation
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validate,
    }),

    // Winston Logger
    WinstonModule.forRoot({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        process.env.NODE_ENV === 'development'
          ? winston.format.combine(
              winston.format.colorize(),
              winston.format.simple(),
            )
          : winston.format.json(),
      ),
      transports: [new winston.transports.Console()],
    }),

    // Infrastructure Modules
    PrismaModule,
    RedisModule,
    CacheModule,

    // Common Modules
    LoggerModule,

    // Domain Modules
    AuthModule,
    UsersModule,
    PendudukModule,
    MonografiModule,
    GeographModule,
    PeristiwaModule,
    SarprasModule,
    DusunModule,
    RukunWargaModule,
    RukunTetanggaModule,
    KewenanganModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
