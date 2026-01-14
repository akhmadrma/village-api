import { Module } from '@nestjs/common';
import { DusunController } from './dusun.controller';
import { DusunService } from './dusun.service';

@Module({
  controllers: [DusunController],
  providers: [DusunService],
})
export class DusunModule {}
