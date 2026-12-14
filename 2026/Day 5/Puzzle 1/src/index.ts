import * as fs from "fs/promises";

async function readCodes(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split(' ');
}

function pushButton(button: string, initValue: number): number {
    let match: RegExpMatchArray | null;

    if (match = button.match(/^\[(\d)\]$/)) {
        const n = Number(match[1]);
        return initValue * 10 + n;
    } else if (match = button.match(/^\[\*(\d)\]$/)) {
        const n = Number(match[1]);
        return initValue * n;
    } else if (match = button.match(/^\[\/(\d)\]$/)) {
        const n = Number(match[1]);
        return Math.trunc(initValue / n);
    } else if (match = button.match(/^\[(\d)\-\>(\d)\]$/)) {
        const n = Number(match[1]);
        const m = Number(match[2]);
        let snum = String(initValue);
        snum = snum.replaceAll(String(n), String(m));
        return parseInt(snum, 10);
    } else if (button == "[oct]") {
        const n = initValue.toString(8);
        return parseInt(n, 10);
    } else if (button == "[bksp]") {
        return Math.trunc(initValue / 10);
    }

    return initValue;
}

let buttons = await readCodes("../input.txt");
const res = new Set<number>();

const n = buttons.length;
for(let i = 0; i < n; i++)
{
    for(let j = 0; j < n; j++)
    {
        for(let k = 0; k < n; k++)
        {
            let value = 0;
            value = pushButton(buttons[i]!, value);
            value = pushButton(buttons[j]!, value);
            value = pushButton(buttons[k]!, value);

            res.add(value)
        }       
    }   
}

console.log([...res].reduce((acc, n) => acc + n, 0))
