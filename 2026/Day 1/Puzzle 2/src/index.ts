import * as fs from 'fs';
import * as readline from 'readline';

async function readIntegers(filePath: string): Promise<number[]> {
    const rl = readline.createInterface({
        input: fs.createReadStream(filePath),
        crlfDelay: Infinity
    });

    const numbers: number[] = [];

    for await (const line of rl) {
        const value = Number(line.trim());

        if (Number.isInteger(value)) {
            numbers.push(value);
        }
    }

    return numbers;
}

function findTop3(arr: number[]): number[] {
  const counts = new Map<number, number>();

  // Count occurrences
  for (const num of arr) {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  }

  // Sort by frequency (descending) and take top 3
  return [...counts.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([num]) => num);
}

let numbers = await readIntegers("../input.txt");
let top3 = findTop3(numbers);
let res = top3[0]! * top3[1]! * top3[2]!;

console.log(res)

