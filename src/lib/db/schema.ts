import { unique, uniqueIndex } from "drizzle-orm/pg-core";
import { pgTable, timestamp, uuid, text } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    name: text("name").notNull().unique(),
});

export const feed = pgTable("feed", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    name: text("name").notNull().unique(),
    url: text("url").notNull().unique(),
    userID: uuid("user_id").notNull().references(() => users.id, {
        onDelete: "cascade",
    }),
    lastFetchedAt: timestamp("last_fetched_at")
});

export const feedFollows = pgTable("feed_follows", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    userID: uuid("user_id").notNull().references(() => users.id, {
        onDelete: "cascade",
    }),
    feedID: uuid("feed_id").notNull().references(() => feed.id, {
        onDelete: "cascade",
    })
},
    (t) => [
        unique("uq_feed_follows_user_feed").on(t.userID, t.feedID),
    ]
)

export const posts = pgTable("posts", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    title: text("title").notNull(),
    url: text("url").unique().notNull(),
    description: text("description"),
    publishedAt: timestamp("published_at").notNull(),
    feedID: uuid("feed_id").notNull().references(() => feed.id, {
        onDelete: "cascade",
    })
})
