import { CommandHandler } from "./commands";
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";
import { User } from "./models";

type UserCommandHandler = (
    cmdName: string,
    user: User,
    ...args: string[]
) => Promise<void>;

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middleWareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: []) => {
        const current = readConfig().currentUserName;
        if(!current){
            throw new Error("You must be logged in to run this command.");
        }
        const user = await getUser(current);
        if(!user){
            throw new Error("user does not exist");
        }
        return handler(cmdName, user, ...args);
    } 
}