import * as fs from "fs/promises";

async function readInstructions(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

function findLocation(instructions: Map<string, string>, loc: string): number[]
{
  let inst = instructions.get(loc)!;

  const matchAt = inst.match(/^at ([-+]?\d+),([-+]?\d+)$/);
  const matchFrom = inst.match(/^([-+]?\d+),([-+]?\d+) from (.+)$/);
  const matchBetween = inst.match(/^between (.+) and (.+)$/);

  if (matchAt) {
      const x = Number(matchAt[1]);
      const y = Number(matchAt[2]);
      return [x, y];
  } else if (matchFrom) {
      const x = Number(matchFrom[1]);
      const y = Number(matchFrom[2]);
      const z = findLocation(instructions, matchFrom[3]!)
      return [z[0]! + x, z[1]! + y];
  } else if (matchBetween) {
      const a = findLocation(instructions, matchBetween[1]!)
      const b = findLocation(instructions, matchBetween[2]!)
      return [(a[0]! + b[0]!) / 2, (a[1]! + b[1]!) / 2]
  }

  return [0,0];
}

let inst = await readInstructions("../input.txt");
const instructions = new Map<string, string>();

for (const i of inst)
{
  let s = i.split(" is ");
  instructions.set(s[0]!, s[1]!);
}

const res = findLocation(instructions, "SHOVEL");

console.log(res);

