import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GLOW } from "../brand/theme";

type Props = {
  x1: number;
  x2: number;
  y: number;
  color?: string;
  appearAt?: number;
};

export const Arrow: React.FC<Props> = ({
  x1,
  x2,
  y,
  color = COLORS.cyan,
  appearAt = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - appearAt,
    fps,
    config: { damping: 200 },
  });
  const len = (x2 - x1) * p;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x1,
          top: y - 3,
          width: len,
          height: 6,
          borderRadius: 3,
          background: color,
          boxShadow: GLOW(color, 12),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x1 + len - 4,
          top: y - 14,
          width: 0,
          height: 0,
          borderTop: "14px solid transparent",
          borderBottom: "14px solid transparent",
          borderLeft: `22px solid ${color}`,
          opacity: p > 0.05 ? 1 : 0,
          filter: `drop-shadow(0 0 8px ${color})`,
        }}
      />
    </>
  );
};