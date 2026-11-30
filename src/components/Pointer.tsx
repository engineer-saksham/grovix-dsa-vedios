import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, GLOW } from "../brand/theme";

type Props = {
  label: string;
  fromX: number;
  toX: number;
  y: number;
  color?: string;
  position?: "above" | "below";
  appearAt?: number;
  moveAt?: number;
};

export const Pointer: React.FC<Props> = ({
  label,
  fromX,
  toX,
  y,
  color = COLORS.cyan,
  position = "above",
  appearAt = 0,
  moveAt = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - moveAt,
    fps,
    config: { damping: 200 },
  });
  const x = fromX + (toX - fromX) * p;
  const opacity = interpolate(frame, [appearAt, appearAt + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const above = position === "above";

  const tri = above
    ? { borderTop: `26px solid ${color}` }
    : { borderBottom: `26px solid ${color}` };

  return (
    <div
      style={{
        position: "absolute",
        left: x - 90,
        top: above ? y - 100 : y,
        width: 180,
        height: 100,
        display: "flex",
        flexDirection: above ? "column" : "column-reverse",
        justifyContent: "flex-end",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          color,
          fontSize: 38,
          fontWeight: 700,
          fontFamily: "sans-serif",
          textShadow: GLOW(color, 10),
          marginBottom: above ? 6 : 0,
          marginTop: above ? 0 : 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: 0,
          height: 0,
          borderLeft: "18px solid transparent",
          borderRight: "18px solid transparent",
          filter: `drop-shadow(0 0 8px ${color})`,
          ...tri,
        }}
      />
    </div>
  );
};