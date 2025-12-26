import { Module } from '@nestjs/common';
import { PendudukController } from './penduduk.controller';
import { PendudukService } from './penduduk.service';

@Module({
  controllers: [PendudukController],
  providers: [PendudukService],
  exports: [PendudukService],
})
export class PendudukModule {}
