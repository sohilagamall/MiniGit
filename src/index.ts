import { parseCommand } from "./cli/parser";
import { executeCommand } from "./cli/dispatcher";


try {
    const parsedCommand = parseCommand();
    executeCommand(parsedCommand);
} catch (error) {
    console.log(error);
}

