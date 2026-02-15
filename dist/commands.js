import { setUser } from "./config";
import { createUser, getUser } from "./lib/db/queries/users";
export async function handlerLogin(cmdName, ...args) {
    if (args.length === 0) {
        throw new Error("a username is required");
    }
    const user = await getUser(args[0]);
    // if (user && user.name === args[0]) {
    //     throw new Error("user does not exist");
    // }
    setUser(args[0]);
    console.log(`Logged in as ${args[0]}, Welcome!`);
}
export async function handlerRegister(cmdName, ...args) {
    if (args.length === 0) {
        throw new Error("a username is required");
    }
    const user = await getUser(args[0]);
    // if (user?.name === args[0]) {
    //     throw new Error("user already exist");
    // }
    const user1 = createUser(args[0]);
    console.log("User created");
    console.log(user1);
    setUser(args[0]);
}
export function RegisterCommand(registry, cmdName, handler) {
    registry[cmdName] = handler;
}
export async function runCommand(registry, cmdName, ...args) {
    await registry[cmdName]?.(cmdName, ...args);
}
