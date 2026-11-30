import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../brand/theme";
import { snakeLayout } from "../utils/layout";
import { computeFloyd } from "../utils/floyd";

type Props = {
  count: number;
  cycleTo: number | null;
  startFrame?: number;
  nodeSize?: number;
};

type P = { x: number; y: number };

const SLOW_COLOR = COLORS.success;
const FAST_COLOR = "#ffb703";

const lerp = (a: P, b: P, t: number): P => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

const Tag: React.FC<{
  x: number;
  y: number;
  label: string;
  color: string;
  above: boolean;
  offset: number;
  opacity?: number;
}> = ({ x, y, label, color, above, offset, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y + (above ? -offset : offset),
      transform: "translate(-50%, -50%)",
      opacity,
      display: "flex",
      flexDirection: above ? "column" : "column-reverse",
      alignItems: "center",
      color,
      fontFamily: "sans-serif",
      fontWeight: 800,
      fontSize: 34,
      letterSpacing: 2,
      textShadow: `0 0 18px ${color}`,
    }}
  >
    <div>{label}</div>
    <div
      style={{
        width: 0,
        height: 0,
        borderLeft: "14px solid transparent",
        borderRight: "14px solid transparent",
        ...(above
          ? { borderTop: `22px solid ${color}` }
          : { borderBottom: `22px solid ${color}` }),
        filter: `drop-shadow(0 0 8px ${color})`,
      }}
    />
  </div>
);

export const FloydPointers: React.FC<Props> = ({
  count,
  cycleTo,
  startFrame = 150,
  nodeSize = 150,
}) => {
  const frame = useCurrentFrame();
  const r = nodeSize / 2;
  const pos = snakeLayout(count);
  const { steps, meetIndex } = computeFloyd(count, cycleTo, {
    startFrame,
    framesPerStep: 60,
  });

  // list ke bahar "null" ki taraf ek point
  const nullPoint = (from: P): P => ({ x: from.x + 170, y: from.y });

  let slowP: P = pos[0];
  let fastP: P = pos[0];
  let fastOpacity = 1;
  let ring = 0;

  for (const s of steps) {
    const t = frame - s.startFrame;
    if (t < 0) break;

    const sFrom = pos[s.slowFrom];
    const sTo = pos[s.slowTo];
    const fFrom = pos[s.fastFrom];
    const fVia: P = s.fastVia === null ? nullPoint(fFrom) : pos[s.fastVia];
    const fTo: P =
      s.fastVia === null
        ? fVia
        : s.fastTo === null
        ? nullPoint(fVia)
        : pos[s.fastTo];

    // slow: ek hop, fast: do hop (same time mein)
    slowP = lerp(sFrom, sTo, ease(t, 8, 38));
    fastP =
      t < 23
        ? lerp(fFrom, fVia, ease(t, 8, 23))
        : lerp(fVia, fTo, ease(t, 23, 38));

    if (s.fastTo === null) {
      fastOpacity = interpolate(t, [30, 50], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    } else {
      fastOpacity = 1;
    }

    if (s.result === "cycle") {
      ring = interpolate(t, [38, 70], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }

  return (
    <AbsoluteFill>
      {meetIndex !== null && ring > 0 && (
        <div
          style={{
            position: "absolute",
            left: pos[meetIndex].x,
            top: pos[meetIndex].y,
            width: nodeSize,
            height: nodeSize,
            borderRadius: "50%",
            border: `6px solid ${COLORS.white}`,
            boxShadow: `0 0 40px ${COLORS.white}`,
            transform: `translate(-50%, -50%) scale(${1 + ring * 0.45})`,
            opacity: 1 - ring * 0.6,
          }}
        />
      )}
      <Tag x={slowP.x} y={slowP.y} label="SLOW" color={SLOW_COLOR} above offset={r + 75} />
      <Tag
        x={fastP.x}
        y={fastP.y}
        label="FAST"
        color={FAST_COLOR}
        above={false}
        offset={r + 75}
        opacity={fastOpacity}
      />
    </AbsoluteFill>
  );
};