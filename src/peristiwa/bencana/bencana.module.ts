import { Module } from '@nestjs/common';
import { BencanaController } from './bencana.controller';
import { BencanaService } from './bencana.service';
import { PrismaModule } from 'src/infra/prisma';

@Module({
  imports: [PrismaModule],
  controllers: [BencanaController],
  providers: [BencanaService],
})
export class PeristiwaBencanaModule {}
