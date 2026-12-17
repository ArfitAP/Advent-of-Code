import * as fs from "fs/promises";

async function readSeed(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

function performStep(current: string, n: number): string {
  let a = current.substring(n, n+n+1);
  return current + a.split('').reverse().join('')
}

let input = await readSeed("../input.txt");
const seed = input[0]?.split(": ")[1]!;
const start = Number(input[1]?.split(": ")[1]!);
const len = Number(input[2]?.split(": ")[1]!);

let pass = seed;

let N = 0;

while (pass.length < start + len)
{
  pass = performStep(pass, N);
  N++;
}

console.log(pass.substring(start-1, start + len - 1));

