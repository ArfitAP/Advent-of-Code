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
            for (let z = i; z < n; z = z + 1)
            {
                for (let k = j+1; k < m; k = k + 1)
                {
                    if(map[z]![k] == "#")
                    {
                        let diffx = k - j;
                        let diffy = z - i;

                        if(z + diffx >= n || i + diffx >= n || k - diffy < 0 || j - diffy < 0)
                        {
                            continue;
                        }

                        if(map[z + diffx]![k - diffy] == "#" && map[i + diffx]![j - diffy] == "#")
                        {
                            res++;
                        }
                    }
                }
            }
        }
    }
}

console.log(res)
