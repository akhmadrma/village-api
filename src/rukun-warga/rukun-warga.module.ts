import { Module } from '@nestjs/common';
import { RukunWargaController } from './rukun-warga.controller';
import { RukunWargaService } from './rukun-warga.service';

@Module({
  controllers: [RukunWargaController],
  providers: [RukunWargaService],
})
export class RukunWargaModule {}
