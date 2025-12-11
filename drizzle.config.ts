import { defineConfig } from 'drizzle-kit';
import 'dotenv/config'; // Add this line

export default defineConfig({
    schema: './src/**/schema.ts',
    out: './drizzle/migrations',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/nestjs-drizzle',
    },
});