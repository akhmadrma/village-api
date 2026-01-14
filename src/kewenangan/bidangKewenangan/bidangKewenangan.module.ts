import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/infra/prisma';
import { BidangKewenanganController } from './bidangKewenangan.controller';
import { BidangKewenanganService } from './bidangKewenangan.service';

@Module({
  imports: [PrismaModule],
  controllers: [BidangKewenanganController],
  providers: [BidangKewenanganService],
})
export class BidangKewenanganModule {}
