import { desc } from "drizzle-orm";
import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};

export async function fetchFeed(url: string): Promise<RSSFeed> {
    const response = await fetch(url, {
        headers: {
            "User-Agent": "gator",
        }
    });
    const res = await response.text();
    const parser = new XMLParser();
    const parsed = parser.parse(res);
    const { channel } = parsed.rss;
    if (!channel) {
        throw new Error("Channel does not exist");
    }
    const { title, link, description } = channel;
    if (!title || !link || !description) {
        throw new Error("Channel object is not right");
    }
    const items = [];
    const { item } = channel;
    if (Array.isArray(item)) {
        for (let i = 0; i < item.length; i++) {
            const { title, link, description, pubDate } = item[i];
            if (!title || !link || !description || !pubDate) {
                continue;
            }
            items.push(item[i]);
        }
    }
    return {
        channel: {
            title: title,
            link: link,
            description: description,
            item: items,
        }
    }
}