import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS } from "../brand/theme";
import { ListNode } from "./ListNode";
import { snakeLayout } from "../utils/layout";

type Props = {
  values: number[];
  cycleTo: number | null; // tail kis index se judega, null = no cycle
  appearAt?: number;
  nodeSize?: number;
};

const NODE_GAP_FRAMES = 15;

export const LinkedList: React.FC<Props> = ({
  values,
  cycleTo,
  appearAt = 0,
  nodeSize = 150,
}) => {
  const frame = useCurrentFrame();
  const r = nodeSize / 2;
  const pos = snakeLayout(values.length);

  const progress = (start: number, dur: number) =>
    interpolate(frame, [start, start + dur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

  // Arrowhead (triangle) at point (x,y) pointing in direction angle
  const Head: React.FC<{ x: number; y: number; angle: number; color: string; opacity: number }> = ({
    x, y, angle, color, opacity,
  }) => (
    <polygon
      points="0,0 -26,-12 -26,12"
      fill={color}
      opacity={opacity}
      transform={`translate(${x},${y}) rotate(${angle})`}
    />
  );

  // Straight edges: node i -> node i+1
  const edges = pos.slice(0, -1).map((a, i) => {
    const b = pos[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const sx = a.x + ux * (r + 8);
    const sy = a.y + uy * (r + 8);
    const ex = b.x - ux * (r + 10);
    const ey = b.y - uy * (r + 10);
    const p = progress(appearAt + i * NODE_GAP_FRAMES + 10, 14);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { sx, sy, ex, ey, p, angle, key: i };
  });

  // Cycle arrow: tail -> cycleTo (curved)
  let cycle: null | {
    d: string; p: number; hx: number; hy: number; angle: number;
  } = null;

  if (cycleTo !== null && values.length > 1) {
    const tail = pos[values.length - 1];
    const target = pos[cycleTo];
    const cx0 = pos.reduce((s, q) => s + q.x, 0) / pos.length;
    const cy0 = pos.reduce((s, q) => s + q.y, 0) / pos.length;
    const mx = (tail.x + target.x) / 2;
    const my = (tail.y + target.y) / 2;
    // perpendicular to tail->target
    let px = -(target.y - tail.y);
    let py = target.x - tail.x;
    const pl = Math.hypot(px, py) || 1;
    px /= pl;
    py /= pl;
    // outward side (centroid se door)
    if ((mx - cx0) * px + (my - cy0) * py < 0) {
      px = -px;
      py = -py;
    }
    const bow = 240;
    const qx = mx + px * bow;
    const qy = my + py * bow;

    const dirT = Math.hypot(qx - tail.x, qy - tail.y);
    const sx = tail.x + ((qx - tail.x) / dirT) * (r + 8);
    const sy = tail.y + ((qy - tail.y) / dirT) * (r + 8);
    const dirE = Math.hypot(qx - target.x, qy - target.y);
    const ex = target.x + ((qx - target.x) / dirE) * (r + 10);
    const ey = target.y + ((qy - target.y) / dirE) * (r + 10);
    const angle = (Math.atan2(ey - qy, ex - qx) * 180) / Math.PI;

    cycle = {
      d: `M ${sx} ${sy} Q ${qx} ${qy} ${ex} ${ey}`,
      p: progress(appearAt + values.length * NODE_GAP_FRAMES + 10, 28),
      hx: ex,
      hy: ey,
      angle,
    };
  }

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {edges.map((e) => (
          <g key={e.key} filter="url(#glow)">
            <line
              x1={e.sx}
              y1={e.sy}
              x2={e.sx + (e.ex - e.sx) * e.p}
              y2={e.sy + (e.ey - e.sy) * e.p}
              stroke={COLORS.cyan}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <Head x={e.ex} y={e.ey} angle={e.angle} color={COLORS.cyan} opacity={e.p > 0.98 ? 1 : 0} />
          </g>
        ))}

        {cycle && (
          <g filter="url(#glow)">
            <path
              d={cycle.d}
              fill="none"
              stroke={COLORS.danger}
              strokeWidth={6}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - cycle.p}
            />
            <Head x={cycle.hx} y={cycle.hy} angle={cycle.angle} color={COLORS.danger} opacity={cycle.p > 0.98 ? 1 : 0} />
          </g>
        )}
      </svg>

      {values.map((v, i) => (
        <ListNode
          key={i}
          value={v}
          x={pos[i].x}
          y={pos[i].y}
          size={nodeSize}
          appearAt={appearAt + i * NODE_GAP_FRAMES}
        />
      ))}
    </AbsoluteFill>
  );
};