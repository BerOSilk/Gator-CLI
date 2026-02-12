import fs from "fs";
import os from "os";
import path from "path";

type Config = {
    dbUrl: string,
    currentUserName: string,
}

export function setUser(user: string) {
    const config: Config = {
        dbUrl: "postgres://wagslane:postgres@localhost:5432/gator",
        currentUserName: user,
    }
    writeConfig(config);
}

export function readConfig(): Config {
    const data = fs.readFileSync(getConfigFilePath(), 'utf8');
    return validateConfig(JSON.parse(data));
}

function getConfigFilePath() {
    const home = os.homedir();
    return home + "/.gatorconfig.json";
}

function writeConfig(cfg: Config) {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(cfg));
}

function validateConfig(rawConfig: any): Config {
    if (rawConfig.dbUrl && rawConfig.currentUserName) return rawConfig as Config;
    return {
        dbUrl: "postgres://example",
        currentUserName: "No User",
    }
}