import * as fs from "fs/promises";

type Equation = {
    coefficients: Map<string, number>;
    x: number;
    y: number;
};

async function readInstructions(filePath: string): Promise<string[]> {
    const content = await fs.readFile(filePath, "utf-8");
    return content.trim().split(/\r?\n/).filter(Boolean);
}

function addCoefficient(
    coefficients: Map<string, number>,
    name: string,
    value: number
) {
    coefficients.set(
        name,
        (coefficients.get(name) ?? 0) + value
    );
}

function parseInstructions(lines: string[]) {
    const equations: Equation[] = [];
    const names = new Set<string>();

    for (const line of lines) {
        const separator = line.indexOf(" is ");
        if (separator < 0) continue;

        const loc = line.slice(0, separator).trim();
        const instruction = line.slice(separator + 4).trim();

        names.add(loc);

        // Absolute position:
        // loc = (x, y)
        const at = instruction.match(
            /^at ([-+]?\d+(?:\.\d+)?),([-+]?\d+(?:\.\d+)?)$/
        );

        if (at) {
            equations.push({
                coefficients: new Map([[loc, 1]]),
                x: Number(at[1]),
                y: Number(at[2])
            });
            continue;
        }

        // Relative position:
        // loc = reference + (dx, dy)
        const from = instruction.match(
            /^([-+]?\d+(?:\.\d+)?),([-+]?\d+(?:\.\d+)?) from (.+)$/
        );

        if (from) {
            const reference = from[3]!.trim();
            names.add(reference);

            const coefficients = new Map<string, number>();
            addCoefficient(coefficients, loc, 1);
            addCoefficient(coefficients, reference, -1);

            equations.push({
                coefficients,
                x: Number(from[1]),
                y: Number(from[2])
            });
            continue;
        }

        // Midpoint:
        // 2 * loc = first + second
        const between = instruction.match(
            /^between (.+) and (.+)$/
        );

        if (between) {
            const first = between[1]!.trim();
            const second = between[2]!.trim();

            names.add(first);
            names.add(second);

            const coefficients = new Map<string, number>();
            addCoefficient(coefficients, loc, 2);
            addCoefficient(coefficients, first, -1);
            addCoefficient(coefficients, second, -1);

            equations.push({
                coefficients,
                x: 0,
                y: 0
            });
        }
    }

    return { equations, names };
}

// Solve a system using reduced row echelon form.
// Returns only variables whose values are uniquely determined.
function solveLinearSystem(
    equations: Equation[],
    names: string[],
    axis: "x" | "y"
): Map<string, number> {
    const n = names.length;
    const indexes = new Map(names.map((name, i) => [name, i]));

    const matrix = equations.map(eq => {
        const row = Array(n + 1).fill(0);

        for (const [name, coefficient] of eq.coefficients) {
            row[indexes.get(name)!] += coefficient;
        }

        row[n] = eq[axis];
        return row;
    });

    const EPS = 1e-9;
    const pivotColumns: number[] = [];
    let pivotRow = 0;

    // Gaussian elimination with partial pivoting.
    for (let col = 0; col < n && pivotRow < matrix.length; col++) {
        let best = pivotRow;

        for (let r = pivotRow + 1; r < matrix.length; r++) {
            if (Math.abs(matrix[r]![col]!) >
                Math.abs(matrix[best]![col]!)) {
                best = r;
            }
        }

        if (Math.abs(matrix[best]![col]!) < EPS) continue;

        [matrix[pivotRow], matrix[best]] =
            [matrix[best]!, matrix[pivotRow]!];

        const pivot = matrix[pivotRow]![col]!;

        for (let j = col; j <= n; j++) {
            matrix[pivotRow]![j] /= pivot;
        }

        for (let r = 0; r < matrix.length; r++) {
            if (r === pivotRow) continue;

            const factor = matrix[r]![col]!;

            if (Math.abs(factor) < EPS) continue;

            for (let j = col; j <= n; j++) {
                matrix[r]![j] -= factor * matrix[pivotRow]![j]!;
            }
        }

        pivotColumns.push(col);
        pivotRow++;
    }

    // Check for contradictory equations.
    for (const row of matrix) {
        const allZero = row.slice(0, n).every(
            value => Math.abs(value) < EPS
        );

        if (allZero && Math.abs(row[n]!) >= EPS) {
            throw new Error(`Contradictory ${axis}-coordinate constraints`);
        }
    }

    const result = new Map<string, number>();
    const pivotSet = new Set(pivotColumns);

    // A pivot variable is uniquely determined only if its row
    // has no nonzero coefficient for any free variable.
    for (let r = 0; r < pivotColumns.length; r++) {
        const pivotCol = pivotColumns[r]!;
        const row = matrix[r]!;

        let unique = true;

        for (let col = 0; col < n; col++) {
            if (!pivotSet.has(col) && Math.abs(row[col]!) >= EPS) {
                unique = false;
                break;
            }
        }

        if (unique) {
            result.set(names[pivotCol]!, row[n]!);
        }
    }

    return result;
}

async function main() {
    const lines = await readInstructions("../input.txt");
    const { equations, names: nameSet } = parseInstructions(lines);

    const names = [...nameSet];

    const xPositions = solveLinearSystem(equations, names, "x");
    const yPositions = solveLinearSystem(equations, names, "y");

    const positions = new Map<string, [number, number]>();

    for (const name of names) {
        const x = xPositions.get(name);
        const y = yPositions.get(name);

        if (x !== undefined && y !== undefined) {
            positions.set(name, [x, y]);
        }
    }

    console.log("Total uniquely resolved positions:", positions.size);
    console.log("SHOVEL:", positions.get("SHOVEL"));
    console.log("BQN:", positions.get("BQN"));
    console.log("MFDHC:", positions.get("MFDHC"));
    console.log("X:", positions.get("X"));

    if (positions.has("BQN") && positions.has("X")) {
        console.log(
            "X equals BQN:",
            positions.get("X")![0] === positions.get("BQN")![0] &&
            positions.get("X")![1] === positions.get("BQN")![1]
        );
    }
}

await main();