import * as fs from "fs/promises";

async function readProgram(filePath: string): Promise<string> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim();
}

let program = await readProgram("../input.txt");

const indexes: Record<string, number> = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
};

let position = 0;
let distance = 0;

for (const p of program)
{
    if(position == indexes[p])
    {
        distance += 6;
    }
    else
    {
        distance += ((indexes[p]! - position + 6) % 6)
        position = indexes[p]!
    }
}

console.log(distance)
