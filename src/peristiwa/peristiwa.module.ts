import { Module } from '@nestjs/common';
import { PeristiwaBencanaModule } from './bencana/bencana.module';
import { PeristiwaKeamananModule } from './keamanan/keamanan.module';

@Module({
  imports: [PeristiwaBencanaModule, PeristiwaKeamananModule],
})
export class PeristiwaModule {}
