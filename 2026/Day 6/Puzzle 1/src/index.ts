import * as fs from "fs/promises";

async function readConnections(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split('\n');
}

function addToMap(map: Map<number, Set<number>>, a: number, b: number): void {
    if (!map.has(a)) {
        map.set(a, new Set<number>());
    }

    map.get(a)!.add(b);

    if (!map.has(b)) {
        map.set(b, new Set<number>());
    }

    map.get(b)!.add(a);
}

function stepsToNearestCorner(
  graph: Map<number, Set<number>>,
  start: number,
  corners: number[]
): number {
  const targets = new Set(corners);

  const visited = new Set<number>();
  const queue: Array<{ node: number; steps: number }> = [
    { node: start, steps: 0 }
  ];

  visited.add(start);

  while (queue.length > 0) {
    const { node, steps } = queue.shift()!;

    // Found the nearest corner
    if (targets.has(node)) {
      return steps;
    }

    const neighbors = graph.get(node) ?? new Set<number>();

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push({ node: neighbor, steps: steps + 1 });
      }
    }
  }

  // No corner is reachable
  return -1;
}

let conn = await readConnections("../input.txt");
const map = new Map<number, Set<number>>();

for(let c of conn)
{
    let x = parseInt(c.split('-')[0]!, 10);
    let y = c.split('-')[1]?.split(',');
    for(let z of y!)
    {
        addToMap(map, x, parseInt(z, 10));
    }
}

let corners = [];
for (const [key, set] of map) {
    if (set.size == 2) {
        corners.push(key);
    }
}

let maxDist = -1;
let node = -1;
for (const [key, set] of map) {
    let tmp = stepsToNearestCorner(map, key, corners);
    if(tmp > maxDist)
    {
        maxDist = tmp;
        node = key;
    }
}

console.log(node);

