import * as fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const filePath = process.env.FILE_PATH;
export function readFile(fileName) {
    const fileContents = JSON.parse(fs.readFileSync(`${filePath}/${fileName}`, "utf-8"));
    return fileContents;
}