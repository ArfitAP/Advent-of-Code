import * as fs from "fs/promises";

async function readCodes(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split(' ');
}

function pushButton(button: string, initValue: number): number {
    let match: RegExpMatchArray | null;
    let res = 0;
    if (match = button.match(/^\[(\d)\]$/)) {
        const n = Number(match[1]);
        res = initValue * 10 + n;
    } else if (match = button.match(/^\[\*(\d)\]$/)) {
        const n = Number(match[1]);
        res = initValue * n;
    } else if (match = button.match(/^\[\/(\d)\]$/)) {
        const n = Number(match[1]);
        res = Math.trunc(initValue / n);
    } else if (match = button.match(/^\[(\d)\-\>(\d)\]$/)) {
        const n = Number(match[1]);
        const m = Number(match[2]);
        let snum = String(initValue);
        snum = snum.replaceAll(String(n), String(m));
        res = parseInt(snum, 10);
    } else if (button == "[oct]") {
        const n = initValue.toString(8);
        res = parseInt(n, 10);
    } else if (button == "[bksp]") {
        res = Math.trunc(initValue / 10);
    }

    return res > 9999 ? initValue : res;
}

let buttons = await readCodes("../input.txt");
const n = buttons.length;

const states = new Set<number>();
states.add(0);

let stateAdded = true;
while(stateAdded)
{
    stateAdded = false;
    for(let s of states)
    {
        for(let i = 0; i < n; i++)
        {
            let value = pushButton(buttons[i]!, s);
            if (!states.has(value)) {
                states.add(value);
                stateAdded = true;
            }
        }
    }
}

console.log([...states].reduce((acc, n) => acc + n, 0))
