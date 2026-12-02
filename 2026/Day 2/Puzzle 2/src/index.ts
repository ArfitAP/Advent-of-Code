import * as fs from "fs/promises";
import { getDistance, indexes, rearrange } from "./rearranger.js";

async function readProgram(filePath: string): Promise<string> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim();
}

let program = await readProgram("../input.txt");

program = rearrange(program);

let position = 0;
let distance = 0;

for (const p of program)
{
    distance += getDistance(position, indexes[p]!)
    position = indexes[p]!
}

console.log(distance)
