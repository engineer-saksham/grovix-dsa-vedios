export type NodePos = { index: number; x: number; y: number };

type LayoutOptions = {
  perRow?: number;
  startX?: number;
  gapX?: number;
  startY?: number;
  gapY?: number;
};

export const snakeLayout = (
  count: number,
  opts: LayoutOptions = {}
): NodePos[] => {
  const {
    perRow = 3,
    startX = 200,
    gapX = 340,
    startY = 700,
    gapY = 380,
  } = opts;

  const positions: NodePos[] = [];
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const goingRight = row % 2 === 0;
    const x = goingRight
      ? startX + col * gapX
      : startX + (perRow - 1 - col) * gapX;
    const y = startY + row * gapY;
    positions.push({ index: i, x, y });
  }
  return positions;
};