import { Injectable, Inject } from '@nestjs/common';
import { DATABASE_CONNECTION } from 'src/database/database-connection';
import * as schema from './schema';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { posts } from './schema';

@Injectable()
export class PostsService {
    constructor(
        @Inject(DATABASE_CONNECTION)
        private readonly database: NodePgDatabase<typeof schema>,
    ) {}
    async getPosts() {
        return this.database.query.posts.findMany();
    }

    async updatePost(postId: number, post: typeof schema.posts.$inferInsert) {
        await this.database
            .update(schema.posts)
            .set(post)
            .where(eq(schema.posts.id, postId));
        return { message: 'Post updated successfully' };
    }

    async createPost(post: typeof schema.posts.$inferInsert) {
        await this.database.insert(schema.posts).values(post);
        return { message: 'Post created successfully' };
    }

    async deletePost(postId: number) {
    await this.database
        .delete(schema.posts)
        .where(eq(schema.posts.id, postId));
    return { message: 'Post deleted successfully' };
}
}
