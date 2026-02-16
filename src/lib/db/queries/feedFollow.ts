import { and, eq } from "drizzle-orm";
import { db } from "..";
import { feed, feedFollows, users } from "../schema";

export async function createFeedFollow(userID: string, feedID: string) {
    const [result] = await db.insert(feedFollows).values({ userID: userID, feedID: feedID }).returning();
    return result;
}

export async function getFeedFollowsForUser(userID: string) {
    const result = await db
        .select({ feed_follow_id: feedFollows.id, user_name: users.name, feed_name: feed.name })
        .from(feedFollows)
        .innerJoin(users, eq(feedFollows.userID, users.id))
        .innerJoin(feed, eq(feedFollows.feedID, feed.id))
        .where(eq(users.id, userID));
    return result;
}

export async function deleteFeedFollow(user_id: string, feed_id: string) {
    await db
        .delete(feedFollows)
        .where(
            and(
                eq(feedFollows.userID, user_id),
                eq(feedFollows.feedID, feed_id)
            )
        );
}