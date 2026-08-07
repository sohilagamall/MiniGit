import { initializeRepository } from "../git/repository";

function executeInit() {
    initializeRepository();
    console.log("Initializing repository...");

}

export { executeInit };
