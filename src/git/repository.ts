import path from "node:path";
import { createDirectories, createDirectory, pathExists, writeFile } from "../utils/filesystem";

function initializeRepository() {
    const repositoryPath = path.join(process.cwd(), ".git");

    console.log("cwd:", process.cwd());
    console.log("repositoryPath:", repositoryPath);
    console.log("exists:", pathExists(repositoryPath));

    if (pathExists(repositoryPath)) {
        throw new Error("Repository already exists.")
    }

    createDirectory(repositoryPath);

    createDirectories(repositoryPath, [
        "objects",
        "refs",
    ]);

    writeFile(
        path.join(repositoryPath, "HEAD"),
        "ref: refs/heads/main\n"
    );
}

export { initializeRepository };