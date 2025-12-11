import { Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from './database-connection';
import { ConfigService } from '@nestjs/config';
import * as usersSchema from '../users/schema';
import { Pool } from 'pg';

@Module({
    providers: [
        {
            provide: DATABASE_CONNECTION,
            useFactory: (configService: ConfigService) => {
                // Here you would normally create and return your database connection
                const pool = new Pool({
                    connectionString: configService.getOrThrow<string>('DATABASE_URL'),
                });
                return drizzle(pool, {
                    schema: {
                        ...usersSchema,
                    },
                });
            },
            inject: [ConfigService],
        }
    ],
    exports: [DATABASE_CONNECTION],
})
export class DatabaseModule {}
