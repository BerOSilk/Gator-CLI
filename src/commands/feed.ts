import { error } from "node:console";
import { readConfig } from "src/config";
import { fetchFeed } from "src/fetchfeed";
import { createFeed, getFeeds, getNextFeedToFetch, markFeedFetched } from "src/lib/db/queries/feed";
import { createFeedFollow } from "src/lib/db/queries/feedFollow";
import { createPost } from "src/lib/db/queries/posts";
import { getUser } from "src/lib/db/queries/users";
import { User } from "src/models";

export async function addFeed(cmdName: string, user: User, ...args: string[]) {
    if (args.length < 2) {
        throw new Error("you must provide feed name and url");
    }
    const feed = await createFeed(args[0], args[1], user.id);
    await createFeedFollow(user.id, feed.id);
    console.log(feed.name, user.name);
}

export async function listFeeds(cmdName: string, ...args: string[]) {
    const feeds = await getFeeds();
    for (const row of feeds) {
        console.log(row.feed_name);
        console.log(row.feed_url);
        console.log(row.user_name);
    }
}

export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args.length < 1) {
        throw new Error("you must specify the time between requests");
    }
    const time_between_reqs = parseDuration(args[0]);
    console.log(`Collecting feeds every ${time_between_reqs}ms`);
    scrapeFeed().catch(handleError);
    const interval = setInterval(() => {
        scrapeFeed().catch(handleError);
    }, time_between_reqs);


    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

async function scrapeFeed() {
    const feed = await getNextFeedToFetch();
    await markFeedFetched(feed.id as string);
    const fetchedFeed = await fetchFeed(feed.url as string);
    for (const itm of fetchedFeed.channel.item) {
        await createPost(itm.title, itm.link, itm.description, new Date(itm.pubDate), feed.id as string);
    }
}

function parseDuration(input: string) {
    const durationString = input.trim();
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationString.match(regex);
    if (!match) {
        throw new Error("Invalid duration.");
    }

    const [, valueStr, unit] = match;
    const value = Number(valueStr);
    switch (unit) {
        case "ms":
            return value;
        case "s":
            return value * 1000;
        case "m":
            return value * 60000;
        case "h":
            return value * 3600000;
    }
}

function handleError(err: Error) {
    console.log(err.message);
}