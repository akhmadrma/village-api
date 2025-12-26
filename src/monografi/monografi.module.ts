import { Module } from '@nestjs/common';
import { MonografiController } from './monografi.controller';
import { MonografiService } from './monografi.service';

@Module({
  controllers: [MonografiController],
  providers: [MonografiService],
  exports: [MonografiService],
})
export class MonografiModule {}
