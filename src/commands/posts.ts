import { getPostsForUser } from "src/lib/db/queries/posts";
import { User } from "src/models";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
    let limit = Number(args[0]);
    if(Number.isNaN(limit)){
        limit = 2;
    }
    const results = await getPostsForUser(user.id, limit);
    console.log(results);
}