import { executeInit } from "../commands/init";

function executeCommand(parsedCommand: ParsedCommand) {
    if (parsedCommand.command === "init") {
        executeInit();
    }
    else if (parsedCommand.command === "commit") {

    }

}

export { executeCommand };