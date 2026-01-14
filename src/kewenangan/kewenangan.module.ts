import { Module } from '@nestjs/common';
import { BidangKewenanganModule } from './bidangKewenangan/bidangKewenangan.module';
import { KategoriKewenanganModule } from './kategoriKewenangan/kategoriKewenangan.module';
import { PrismaModule } from 'src/infra/prisma';
import { KewenanganService } from './kewenangan.service';
import { KewenanganController } from './kewenangan.controller';

@Module({
  imports: [BidangKewenanganModule, KategoriKewenanganModule, PrismaModule],
  controllers: [KewenanganController],
  providers: [KewenanganService],
  exports: [KewenanganService],
})
export class KewenanganModule {}
