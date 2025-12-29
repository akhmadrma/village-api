import { Module } from '@nestjs/common';
import { GeographController } from './geograph.controller';
import { GeographService } from './geograph.service';

@Module({
  controllers: [GeographController],
  providers: [GeographService],
  exports: [GeographService],
})
export class GeographModule {}
