import { error } from "node:console";
import { readConfig } from "src/config";
import { createFeed, getFeeds } from "src/lib/db/queries/feed";
import { createFeedFollow } from "src/lib/db/queries/feedFollow";
import { getUser } from "src/lib/db/queries/users";
import { User } from "src/models";

export async function addFeed(cmdName: string, user: User, ...args: string[]) {
    if(args.length < 2){
        throw new Error("you must provide feed name and url");
    }
    const feed = await createFeed(args[0], args[1], user.id);
    await createFeedFollow(user.id, feed.id);
    console.log(feed.name, user.name);
}

export async function listFeeds(cmdName: string, ...args: string[]) {
    const feeds = await getFeeds();
    for(const row of feeds){
        console.log(row.feed_name);
        console.log(row.feed_url);
        console.log(row.user_name);
    }
}