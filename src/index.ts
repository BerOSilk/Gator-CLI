import { CommandRegistry, RegisterCommand, runCommand } from "./commands";
import { addFeed, handlerAgg, listFeeds } from "./commands/feed";
import { handlerFollow, handlerfollowing, handlerUnfollow } from "./commands/feedFollow";
import { handlerBrowse } from "./commands/posts";
import { handlerList, handlerLogin, handlerRegister, handlerReset } from "./commands/users";
import { middleWareLoggedIn } from "./middlewareLoggedIn";

async function main() {
    const registry: CommandRegistry = {};
    RegisterCommand(registry, "login", handlerLogin);
    RegisterCommand(registry, "register", handlerRegister);
    RegisterCommand(registry, "reset", handlerReset);
    RegisterCommand(registry, "users", handlerList);
    RegisterCommand(registry, "agg", handlerAgg);
    RegisterCommand(registry, "addfeed", middleWareLoggedIn(addFeed));
    RegisterCommand(registry, "feeds", listFeeds);
    RegisterCommand(registry, "follow", middleWareLoggedIn(handlerFollow));
    RegisterCommand(registry, "following", middleWareLoggedIn(handlerfollowing));
    RegisterCommand(registry, "unfollow", middleWareLoggedIn(handlerUnfollow));
    RegisterCommand(registry, "browse", middleWareLoggedIn(handlerBrowse));
    const argv = process.argv.slice(2);
    if (argv.length === 0) {
        throw new Error("not enough arguments were provided")
    }
    const cmdName = argv[0];
    const args = argv.slice(1);
    await runCommand(registry, cmdName, ...args);
    
    process.exit(0);
}

main();