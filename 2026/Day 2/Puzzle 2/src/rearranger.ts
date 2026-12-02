
export function rearrange(program: string): string {

    const counts = new Map<string, number>();
    for (const p of program)
    {
        counts.set(p, (counts.get(p) ?? 0) + 1);
    }
    
    let res = "";
    let n = program.length;

    let position = 0;
    for (let i = 0; i < n; i++)
    {
        let bestprogram: string | undefined = undefined;
        let bestscore: number | undefined = undefined;

        for (const key of Object.keys(indexes)) {
            if(counts.get(key) === undefined || counts.get(key) == 0)
            {
                continue;
            }

            let score = getDistance(position, indexes[key]!);
            if(bestscore === undefined || score > bestscore)
            {
                bestscore = score;
                bestprogram = key;
            }
        }

        res = res + bestprogram;
        counts.set(bestprogram!, counts.get(bestprogram!)! - 1);
    }

    return res;
}

export function getDistance(pos1: number, pos2: number): number {

    if(pos1 == pos2)
    {
        return 6;
    }
    else
    {
        return ((pos2 - pos1 + 6) % 6)
    }
}

export const indexes: Record<string, number> = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
};
