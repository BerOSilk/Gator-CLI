# Gator

Gator is a **CLI RSS aggregator** that lets you:

- Add RSS feeds and store them in **PostgreSQL**
- Follow/unfollow feeds added by other users
- Run an aggregator loop to fetch posts from RSS feeds
- Browse collected posts from the terminal

This project is implemented in **TypeScript (Node.js)** and uses **Drizzle ORM** + **drizzle-kit** for database access/migrations.

## Requirements

- [Node.js](https://nodejs.org/) (recommended: latest LTS)
- [PostgreSQL](https://www.postgresql.org/)

## Setup

### 1) Install dependencies

```bash
npm ci
```

### 2) Create a PostgreSQL database

Start Postgres, connect with `psql`, then:

```sql
CREATE DATABASE gator;
```

### 3) Create the config file

Gator reads config from **`~/.gatorconfig.json`** (your home directory).

Create `~/.gatorconfig.json`:

```json
{
  "dbUrl": "postgres://<username>:<password>@<host>/<database>"
}
```

- **`dbUrl`**: a PostgreSQL connection string used by both the CLI and drizzle-kit migrations
- **`currentUserName`**: optional; Gator will set this automatically after `register`/`login`

### 4) Run database migrations

This repo uses **drizzle-kit** migrations stored in `src/lib/db-out/`.

```bash
npm run migrate
```

## Running the CLI (dev)

Use:

```bash
npm run start <command> [args...]
```

Examples:

```bash
npm run start register alice
npm run start login alice
npm run start addfeed "Hacker News" "https://hnrss.org/frontpage"
npm run start agg 30s
```

## Building & running compiled output (optional)

```bash
npx tsc
node dist/index.js <command> [args...]
```

## Commands

All commands follow this format:

```bash
npm run start <command> [arguments...]
```

When running in this repo, use `npm start --` instead of `gator` (see examples above).

- **register**: Create a new user and set them as current
  - Usage: `register <username>`
- **login**: Switch to an existing user
  - Usage: `login <username>`
- **users**: List all users (marks the current user)
  - Usage: `users`
- **reset**: Delete all users (cascades to related data)
  - Usage: `reset`
- **addfeed**: Add a new feed (requires login)
  - Usage: `addfeed <feed_name> <feed_url>`
- **feeds**: List all feeds in the database
  - Usage: `feeds`
- **follow**: Follow an existing feed by URL (requires login)
  - Usage: `follow <feed_url>`
- **following**: List feeds followed by the current user (requires login)
  - Usage: `following`
- **unfollow**: Unfollow a feed by URL (requires login)
  - Usage: `unfollow <feed_url>`
- **agg**: Run the aggregator loop (requires a duration)
  - Usage: `agg <time_between_requests>`
  - Duration format: `<number><unit>` where unit is one of `ms`, `s`, `m`, `h` (example: `10s`, `5m`)
- **browse**: List posts (requires login)
  - Usage: `browse [limit]` (default `2`)

## Troubleshooting

- **Config file not found**: ensure `~/.gatorconfig.json` exists and contains a valid `dbUrl`.
- **Migrations fail**: drizzle-kit also reads `~/.gatorconfig.json`, so create the config file *before* running `npm run migrate`.


