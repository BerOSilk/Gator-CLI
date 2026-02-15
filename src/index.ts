import { CommandRegistry, handlerLogin, RegisterCommand, runCommand } from "./commands";

async function main() {
    const registry: CommandRegistry = {};
    RegisterCommand(registry, "login", handlerLogin);
    const argv = process.argv.slice(2);
    if(argv.length === 0){
        throw new Error("not enough arguments were provided")
    }
    const cmdName = argv[0];
    const args = argv.slice(1);
    runCommand(registry, cmdName, ...args);
    process.exit();
}

main();