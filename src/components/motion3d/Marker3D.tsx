import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

type Props = {
  type: "BUY" | "SELL";
  x: number;
  y: number; // Pillar top Y
  price: number;
  dayText: string;
  startFrame?: number;
};

export const Marker3D: React.FC<Props> = ({
  type,
  x,
  y,
  price,
  dayText,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  if (progress <= 0) return null;

  const isBuy = type === "BUY";
  const mainColor = isBuy ? "#C6F36B" : "#FFAA70";
  const bgColor = isBuy ? "rgba(18, 30, 20, 0.95)" : "rgba(35, 20, 15, 0.95)";

  const pulse = 0.85 + 0.15 * Math.sin((frame / 10) * Math.PI);
  const floatY = -80 * progress + Math.sin(frame / 15) * 6;

  return (
    <g transform={`translate(${x}, ${y + floatY})`}>
      {/* Vertical Light Beacon Line descending to pillar */}
      <line
        x1={0}
        y1={24}
        x2={0}
        y2={-floatY}
        stroke={mainColor}
        strokeWidth={2}
        strokeDasharray="4 4"
        opacity={0.7}
      />

      {/* Target Reticle Rings */}
      <circle
        r={24 * pulse}
        fill="none"
        stroke={mainColor}
        strokeWidth={1.5}
        opacity={0.4}
        style={{ filter: `drop-shadow(0 0 10px ${mainColor})` }}
      />
      <circle
        r={14}
        fill="none"
        stroke={mainColor}
        strokeWidth={2}
        opacity={0.8}
      />

      {/* 3D Floating Badge */}
      <g transform="translate(-65, -55)">
        <rect
          width={130}
          height={44}
          rx={10}
          fill={bgColor}
          stroke={mainColor}
          strokeWidth={2}
          style={{
            filter: `drop-shadow(0 0 25px ${mainColor}80)`,
          }}
        />

        {/* Action Tag: BUY @ ₹1 or SELL @ ₹6 */}
        <text
          x={65}
          y={20}
          fill={mainColor}
          fontSize={15}
          fontWeight={900}
          letterSpacing={2}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
        >
          {isBuy ? "▲ BUY POINT" : "▼ SELL POINT"}
        </text>

        {/* Day & Price sub-label */}
        <text
          x={65}
          y={35}
          fill="#f2f7ff"
          fontSize={11}
          fontWeight={700}
          letterSpacing={1}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
        >
          {dayText.toUpperCase()} @ ₹{price}
        </text>
      </g>
    </g>
  );
};

