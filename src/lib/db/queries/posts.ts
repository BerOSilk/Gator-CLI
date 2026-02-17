import { eq } from "drizzle-orm";
import { db } from "..";
import { feed, posts } from "../schema";

export async function createPost(title: string, url: string, description: string, published_at: Date, feed_id: string,) {
    const [result] = await db
        .insert(posts)
        .values({
            title: title,
            url: url,
            description: description,
            publishedAt: published_at,
            feedID: feed_id,
        })
        .returning();
    return result;
}

export async function getPostsForUser(user_id: string, limit: number) {
    const results = await db.select().from(posts).innerJoin(feed, eq(feed.id, posts.feedID)).where(eq(feed.userID, user_id)).limit(limit);
    return results;
}