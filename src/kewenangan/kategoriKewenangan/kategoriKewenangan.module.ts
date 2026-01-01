import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/infra/prisma';
import { KategoriKewenanganController } from './kategoriKewenangan.controller';
import { KategoriKewenanganService } from './kategoriKewenangan.service';

@Module({
  imports: [PrismaModule],
  controllers: [KategoriKewenanganController],
  providers: [KategoriKewenanganService],
})
export class KategoriKewenanganModule {}
