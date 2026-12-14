import * as fs from "fs/promises";

async function readCodes(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

let codes = await readCodes("../input.txt");

let res = 0;
for (const barcode of codes)
{
    const code = [...barcode];
    let n = code.length;
    for(let sl = 1; sl <= n; sl++)
    {
        let sampleFound = true;
        let sample = code.slice(0, sl);

        for (let i = 0; i < n; i = i + sl)
        {          
            for(let j = 0; j < sl; j++)
            {
                if(i+j >= n) break;

                if(sample[j] == "?" && code[i+j] != "?")
                {
                    sample[j] = code[i+j]!;
                }
                else if(sample[j] != code[i+j] && code[i+j] != "?")
                {
                    sampleFound = false;
                    break;
                }
            }

            if(sampleFound == false) break;
        }

        if(sampleFound)
        {
            res = res + sample.length;
            break;
        }
    }
}

console.log(res);
