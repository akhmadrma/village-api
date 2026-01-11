import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/infra/prisma';
import { SarprasController } from './sarpras.controller';
import { SarprasService } from './sarpras.service';

@Module({
  imports: [PrismaModule],
  controllers: [SarprasController],
  providers: [SarprasService],
})
export class SarprasModule {}
