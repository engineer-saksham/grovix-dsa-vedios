export type FloydStep = {
  step: number;            // 1, 2, 3...
  slowFrom: number;
  slowTo: number;
  fastFrom: number;
  fastVia: number | null;  // fast ka beech wala node (null = list khatam)
  fastTo: number | null;   // null = fast list ke end par pahunch gaya
  startFrame: number;
  durationFrames: number;
  result: "continue" | "cycle" | "nocycle";
};

export type FloydResult = {
  steps: FloydStep[];
  hasCycle: boolean;
  meetIndex: number | null;
  totalFrames: number;
};

type Opts = {
  startFrame?: number;      // pehla step kis frame par shuru ho
  framesPerStep?: number;   // har step kitne frames ka
};

export const computeFloyd = (
  length: number,
  cycleTo: number | null,
  opts: Opts = {}
): FloydResult => {
  const { startFrame = 0, framesPerStep = 60 } = opts;

  // Node i ke baad kaun aata hai?
  const next = (i: number): number | null => {
    if (i < length - 1) return i + 1;
    return cycleTo; // tail: cycle ho to cycleTo, warna null
  };

  const steps: FloydStep[] = [];
  let slow = 0;
  let fast: number | null = 0;
  let meetIndex: number | null = null;
  let hasCycle = false;

  const MAX_STEPS = length * 4 + 10; // safety, infinite loop se bachne ke liye

  for (let n = 1; n <= MAX_STEPS; n++) {
    const slowFrom = slow;
    const fastFrom = fast as number;

    const slowTo = next(slow) as number;
    const fastVia = next(fastFrom);
    const fastTo = fastVia === null ? null : next(fastVia);

    let result: FloydStep["result"] = "continue";

    if (fastTo === null) {
      result = "nocycle";
    } else if (slowTo === fastTo) {
      result = "cycle";
      hasCycle = true;
      meetIndex = slowTo;
    }

    steps.push({
      step: n,
      slowFrom,
      slowTo,
      fastFrom,
      fastVia,
      fastTo,
      startFrame: startFrame + (n - 1) * framesPerStep,
      durationFrames: framesPerStep,
      result,
    });

    if (result !== "continue") break;

    slow = slowTo;
    fast = fastTo;
  }

  return {
    steps,
    hasCycle,
    meetIndex,
    totalFrames: steps.length * framesPerStep,
  };
};