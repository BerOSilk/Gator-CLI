import { CommandRegistry, handlerList, handlerLogin, handlerRegister, handlerReset, RegisterCommand, runCommand } from "./commands";

async function main() {
    const registry: CommandRegistry = {};
    RegisterCommand(registry, "login", handlerLogin);
    RegisterCommand(registry, "register", handlerRegister);
    RegisterCommand(registry, "reset", handlerReset);
    RegisterCommand(registry, "users", handlerList);
    const argv = process.argv.slice(2);
    if(argv.length === 0){
        throw new Error("not enough arguments were provided")
    }
    const cmdName = argv[0];
    const args = argv.slice(1);
    await runCommand(registry, cmdName, ...args);
    process.exit(0);
}

main();