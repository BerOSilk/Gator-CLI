import { setUser } from "./config";

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if(args.length === 0){
        throw new Error("a username is required");
    }
    setUser(args[0]);
    console.log(`Logged in as ${args[0]}, Welcome!`);
}

export type CommandRegistry = Record<string, CommandHandler>

export function RegisterCommand(registry: CommandRegistry, cmdName: string, handler: CommandHandler) {
    registry[cmdName] = handler;
}

export async function runCommand(registry: CommandRegistry, cmdName: string, ...args: string[]){
    await registry[cmdName]?.(cmdName, ...args);
}