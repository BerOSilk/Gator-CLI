import { readConfig, setUser } from "./config";

function main() {
    setUser("Baraa");
    console.log(readConfig());
}

main();