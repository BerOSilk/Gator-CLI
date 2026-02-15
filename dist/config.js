import fs from "fs";
import os from "os";
export function setUser(user) {
    const cfg = readConfig();
    cfg.currentUserName = user;
    writeConfig(cfg);
}
export function readConfig() {
    const data = fs.readFileSync(getConfigFilePath(), 'utf8');
    return validateConfig(JSON.parse(data));
}
function getConfigFilePath() {
    const home = os.homedir();
    return home + "/.gatorconfig.json";
}
function writeConfig(cfg) {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(cfg));
}
function validateConfig(rawConfig) {
    if (rawConfig.dbUrl && rawConfig.currentUserName)
        return rawConfig;
    return {
        dbUrl: rawConfig.dbUrl,
    };
}
