import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { users } from "src/users/schema";

export const posts = pgTable("posts", {
    id: serial('id').primaryKey(),
    content: text('content'),
    published: boolean('published').default(false),
    timestamp: timestamp('timestamp').defaultNow(),
    // userID: integer('user_id').references(() => users.id),
});

// export const postRelations = relations(posts, ({ one }) => ({
//     user: one(users, {
//         fields: [posts.userID],
//         references: [users.id],
//     }),
// }));