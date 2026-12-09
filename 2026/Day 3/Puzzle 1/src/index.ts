import * as fs from "fs/promises";

async function readMap(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

let map = await readMap("../input.txt");
let n = map.length;
let m = map[0]?.length ?? 0;
let res = 0;

for (let i = 0; i < n; i = i + 1)
{
    for (let j = 0; j < m; j = j + 1)
    {
        if(map[i]![j] == "#")
        {
            for (let k = j+1; k < m; k = k + 1)
            {
                if(map[i]![k] == "#")
                {
                    let diff = k - j;
                    if(i + diff < n && map[i + diff]![j] == "#" && map[i + diff]![k] == "#")
                    {
                        res++;
                    }
                }
            }
        }
    }
}

console.log(res)
