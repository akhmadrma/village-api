import { Module } from '@nestjs/common';
import { RukunTetanggaService } from './rukun-tetangga.service';
import { RukunTetanggaController } from './rukun-tetangga.controller';

@Module({
  providers: [RukunTetanggaService],
  controllers: [RukunTetanggaController],
})
export class RukunTetanggaModule {}
