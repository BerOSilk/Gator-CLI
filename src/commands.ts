import { readConfig, setUser } from "./config";
import { createUser, deleteUsers, getUser, getUsers } from "./lib/db/queries/users";

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("a username is required");
    }
    const user = await getUser(args[0]);
    if (!user || user.name !== args[0]) {
        throw new Error("user does not exist");
    }
    setUser(args[0]);
    console.log(`Logged in as ${args[0]}, Welcome!`);
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("a username is required");
    }
    const user = await getUser(args[0]);
    if (user?.name === args[0]) {
        throw new Error("user already exist");
    }
    const user1 = await createUser(args[0]);
    console.log("User created");
    console.log(user1);
    setUser(args[0]);
}

export async function handlerList(cmdName: string, ...args: string[]) {
    const res = await getUsers();
    const current = readConfig().currentUserName;
    for (let user of res) {
        console.log("*", user.name, current === user.name ? "(current)" : "");
    }
}

export async function handlerReset(cmdName: string, ...args: string[]) {
    await deleteUsers();
}

export type CommandRegistry = Record<string, CommandHandler>

export function RegisterCommand(registry: CommandRegistry, cmdName: string, handler: CommandHandler) {
    registry[cmdName] = handler;
}

export async function runCommand(registry: CommandRegistry, cmdName: string, ...args: string[]) {
    await registry[cmdName]?.(cmdName, ...args);
}