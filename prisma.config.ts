import { defineConfig, env } from 'prisma/config';
import 'dotenv/config';

export default defineConfig({
  schema: 'src/infra/prisma/schema.prisma',
  datasource: {
    url: env('DATABASE_URL'),
  },
  migrations: {
    path: 'src/infra/prisma/migrations',
    seed: 'tsx src/infra/prisma/seed.ts',
  },
});
