import * as fs from "fs/promises";

type Point = {
  x: number;
  y: number;
};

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

function getPointsAtManhattanDistance(
  center: Point,
  distance: number
): Point[] {
  const points: Point[] = [];

  if (distance < 0 || !Number.isInteger(distance)) {
    return points;
  }

  for (let dx = -distance; dx <= distance; dx++) {
    const dy = distance - Math.abs(dx);

    points.push({
      x: center.x + dx,
      y: center.y + dy,
    });

    // Avoid adding the same point twice when dy === 0
    if (dy !== 0) {
      points.push({
        x: center.x + dx,
        y: center.y - dy,
      });
    }
  }

  return points;
}

function findIntersection(
  list1: Point[],
  list2: Point[],
  list3: Point[]
): Point[] {
  const set2 = new Set(list2.map(p => `${p.x},${p.y}`));
  const set3 = new Set(list3.map(p => `${p.x},${p.y}`));

  return list1.filter(
    p => set2.has(`${p.x},${p.y}`) &&
         set3.has(`${p.x},${p.y}`)
  );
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

let d1 = stepsToNearestCorner(map, 1, [2026]);
let d2 = stepsToNearestCorner(map, 2, [2026]);
let d3 = stepsToNearestCorner(map, 3, [2026]);

let p1 = getPointsAtManhattanDistance({ x: 47, y: 30 }, d1)
let p2 = getPointsAtManhattanDistance({ x: 29, y: 59 }, d2)
let p3 = getPointsAtManhattanDistance({ x: 56, y: 35 }, d3)

console.log(findIntersection(p1,p2,p3));

