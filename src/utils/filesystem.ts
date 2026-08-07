import fs from "node:fs";
import path from "node:path";


function pathExists(path: string): boolean {
    return fs.existsSync(path);
}

function createDirectory(path: string): void {
    fs.mkdirSync(path);
}

function createDirectories(parentPath: string, directories: string[]): void {
    for (const directory of directories) {
        createDirectory(path.join(parentPath, directory));
    }
}

function writeFile(filePath: string, content: string): void {
    fs.writeFileSync(filePath, content);
}

export { pathExists, createDirectory, createDirectories, writeFile };