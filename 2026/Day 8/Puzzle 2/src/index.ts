import * as fs from "fs/promises";

async function readSeed(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

function stepsForLen(index: number, seedLen: number): number
{
  return Math.ceil((-1 + Math.sqrt(1-8*(seedLen-index))) / 2.0)
}

function charAtI(i: number, seedLen: number) : string
{

  if(i < seedLen + 1)
  {
    return seed[i-1]!;
  }

  let steps = stepsForLen(i, seedLen);
  let totalLen = seedLen + (steps*(steps+1)) / 2;
  let origindexoff = totalLen - i;

  return charAtI(steps + origindexoff, seedLen);
}

let input = await readSeed("../input.txt");
const seed = input[0]?.split(": ")[1]!;
const start = Number(input[1]?.split(": ")[1]!) + 100000000000000;
const len = Number(input[2]?.split(": ")[1]!);

let res = "";
for(let i = start; i < start + len; i++)
{
  res = res + charAtI(i, seed.length);
}

console.log(res);
