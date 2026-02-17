import { eq, sql } from "drizzle-orm";
import { db } from "..";
import { feed, users } from "../schema";

export async function createFeed(name: string, url: string, user_id: string) {
    const [result] = await db.insert(feed).values({ name: name, url: url, userID: user_id }).returning();
    return result;
}

export async function getFeeds() {
    const result = await db
        .select({ feed_id: feed.id, feed_name: feed.name, feed_url: feed.url, user_name: users.name })
        .from(feed)
        .innerJoin(users, eq(users.id, feed.userID));
    return result;
}

export async function getNextFeedToFetch() {
    const [result] = await db.execute(sql`SELECT * FROM feed ORDER BY last_fetched_at ASC NULLS FIRST LIMIT 1`);
    return result;
}

export async function markFeedFetched(feedID: string) {
    const [result] = await db.update(feed).set({ lastFetchedAt: new Date(), updatedAt: new Date() }).where(eq(feed.id, feedID)).returning();
    return result;
}