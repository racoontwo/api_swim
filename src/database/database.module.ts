import { Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from './database-connection';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import * as postsSchema from 'src/posts/schema';
import * as usersSchema from '../users/schema';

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
                        ...postsSchema,
                    },
                });
            },
            inject: [ConfigService],
        }
    ],
    exports: [DATABASE_CONNECTION],
})
export class DatabaseModule {}
