import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

type Props = {
  buyPoint: { x: number; y: number }; // Tuesday ₹1 top
  sellPoint: { x: number; y: number }; // Friday ₹6 top
  startFrame?: number;
};

export const ProfitBracket3D: React.FC<Props> = ({
  buyPoint,
  sellPoint,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (progress <= 0) return null;

  const lime = "#C6F36B";

  // Horizontal baseline from buyPoint.x to sellPoint.x at buyPoint.y
  const currentBaselineX2 = buyPoint.x + (sellPoint.x - buyPoint.x) * progress;

  // Vertical profit segment at Friday (from buyPoint.y up to sellPoint.y)
  const currentProfitTopY = buyPoint.y + (sellPoint.y - buyPoint.y) * progress;

  return (
    <g>
      {/* 1. Horizontal Reference Baseline (chronological timeline link) */}
      <line
        x1={buyPoint.x}
        y1={buyPoint.y}
        x2={currentBaselineX2}
        y2={buyPoint.y}
        stroke={lime}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={0.65}
      />

      {/* 2. Direct Diagonal Ray between Entry and Exit */}
      <line
        x1={buyPoint.x}
        y1={buyPoint.y}
        x2={buyPoint.x + (sellPoint.x - buyPoint.x) * progress}
        y2={buyPoint.y + (sellPoint.y - buyPoint.y) * progress}
        stroke={lime}
        strokeWidth={3}
        opacity={0.5}
        style={{ filter: `drop-shadow(0 0 10px ${lime})` }}
      />

      {/* 3. Highlighted Vertical Profit Segment at Friday */}
      <line
        x1={sellPoint.x}
        y1={buyPoint.y}
        x2={sellPoint.x}
        y2={currentProfitTopY}
        stroke={lime}
        strokeWidth={5}
        strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 18px ${lime})` }}
      />

      {/* Caliper End Caps */}
      {progress > 0.4 && (
        <>
          <line
            x1={sellPoint.x - 14}
            y1={buyPoint.y}
            x2={sellPoint.x + 14}
            y2={buyPoint.y}
            stroke={lime}
            strokeWidth={3}
          />
          <line
            x1={sellPoint.x - 14}
            y1={sellPoint.y}
            x2={sellPoint.x + 14}
            y2={sellPoint.y}
            stroke={lime}
            strokeWidth={3}
          />
        </>
      )}

      {/* 4. Glowing 3D Profit Callout Pill */}
      {progress > 0.6 && (
        <g
          transform={`translate(${sellPoint.x + 35}, ${(buyPoint.y + sellPoint.y) / 2 - 28})`}
          style={{ opacity: (progress - 0.6) / 0.4 }}
        >
          <rect
            width={170}
            height={56}
            rx={14}
            fill="#061208"
            stroke={lime}
            strokeWidth={2}
            style={{
              filter: `drop-shadow(0 0 35px rgba(198, 243, 107, 0.7))`,
            }}
          />
          <text
            x={85}
            y={22}
            fill="#a5b3cd"
            fontSize={11}
            fontWeight={800}
            letterSpacing={2}
            fontFamily="'Segoe UI', Roboto, sans-serif"
            textAnchor="middle"
          >
            MAXIMUM SPREAD
          </text>
          <text
            x={85}
            y={42}
            fill={lime}
            fontSize={18}
            fontWeight={900}
            fontFamily="'Segoe UI', Roboto, sans-serif"
            textAnchor="middle"
            style={{ filter: `drop-shadow(0 0 8px ${lime})` }}
          >
            +₹5.00 (+500%)
          </text>
        </g>
      )}
    </g>
  );
};
