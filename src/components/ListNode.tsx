import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, GLOW } from "../brand/theme";

type Props = {
  value: number | string;
  x: number;
  y: number;
  color?: string;
  appearAt?: number;
  size?: number;
};

export const ListNode: React.FC<Props> = ({
  value,
  x,
  y,
  color = COLORS.cyan,
  appearAt = 0,
  size = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - appearAt,
    fps,
    config: { damping: 12 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        border: `5px solid ${color}`,
        boxShadow: GLOW(color, 30),
        background: "rgba(11, 27, 58, 0.85)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: COLORS.white,
        fontSize: size * 0.4,
        fontWeight: 700,
        fontFamily: "sans-serif",
        transform: `scale(${progress})`,
        opacity: Math.min(1, progress),
      }}
    >
      {value}
    </div>
  );
};