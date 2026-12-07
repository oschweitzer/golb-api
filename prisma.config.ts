import { defineConfig } from 'prisma/config';

// Prisma 7 no longer loads `.env` files: load it ourselves when present.
try {
  process.loadEnvFile();
} catch {
  // No .env file: rely on the environment.
}

export default defineConfig({
  schema: 'src/schemas/Prisma/schema.prisma',
  migrations: { path: 'src/schemas/Prisma/migrations' },
  // `prisma generate` (run by `postinstall`) does not need a database, so a missing
  // DATABASE_URL must not fail here; the migrate commands report it themselves.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
