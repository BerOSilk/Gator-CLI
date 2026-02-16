import { readConfig } from "src/config";
import { getFeeds } from "src/lib/db/queries/feed";
import { createFeedFollow, deleteFeedFollow, getFeedFollowsForUser } from "src/lib/db/queries/feedFollow";
import { getUser } from "src/lib/db/queries/users";
import { User } from "src/models";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length < 1) {
        throw new Error("feed url is required");
    }
    const feed = (await getFeeds()).filter(f => f.feed_url === args[0])[0];
    if (!feed) {
        throw new Error("feed is not registered");
    }
    const feedFollow = await createFeedFollow(user.id, feed.feed_id);
    console.log(feedFollow);
}

export async function handlerfollowing(cmdName: string, user: User, ...args: string[]) {
    const feedFollows = await getFeedFollowsForUser(user.id);
    for (const feedfollow of feedFollows) {
        console.log(feedfollow.feed_name);
    }
}

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    if(args.length < 1) {
        throw new Error("feed url is required");
    }
    const feed = (await getFeeds()).filter(f => f.feed_url === args[0])[0];
    if(!feed){
        throw new Error("feed is not registered");
    }
    await deleteFeedFollow(user.id, feed.feed_id);
}