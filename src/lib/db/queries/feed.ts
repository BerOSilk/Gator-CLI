import { eq } from "drizzle-orm";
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