import { Global, Module } from '@nestjs/common';
import { RedisCacheRepository } from './redis-cache.repository';

@Global()
@Module({
  providers: [RedisCacheRepository],
  exports: [RedisCacheRepository],
})
export class CacheModule {}
