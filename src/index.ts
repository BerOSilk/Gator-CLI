import { CommandRegistry, RegisterCommand, runCommand } from "./commands";
import { handlerList, handlerLogin, handlerRegister, handlerReset } from "./commands/users";
import { fetchFeed } from "./fetchfeed";

async function main() {
    const registry: CommandRegistry = {};
    RegisterCommand(registry, "login", handlerLogin);
    RegisterCommand(registry, "register", handlerRegister);
    RegisterCommand(registry, "reset", handlerReset);
    RegisterCommand(registry, "users", handlerList);
    RegisterCommand(registry, "agg", async () => {
        const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
        console.log(JSON.stringify(feed));
    });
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