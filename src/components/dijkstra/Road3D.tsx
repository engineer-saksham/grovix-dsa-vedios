import React from "react";
import { useCurrentFrame } from "remotion";

export type Road3DProps = {
  id: string; // e.g. "HOME-JUNCTION", "HOME-MARKET", etc.
  from: { x: number; y: number };
  to: { x: number; y: number };
  weight: number;
  isActive?: boolean;
  isExploring?: boolean;
  isShortest?: boolean;
  isDimmed?: boolean;
  opacity?: number;
  labelOffsetY?: number;
};

export const Road3D: React.FC<Road3DProps> = ({
  from,
  to,
  weight,
  isActive = false,
  isExploring = false,
  isShortest = false,
  isDimmed = false,
  opacity = 1,
  labelOffsetY = -18,
}) => {
  const frame = useCurrentFrame();

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;

  // Road highlight color
  const roadColor = isShortest
    ? "#C6F36B" // Lime highlight for shortest path
    : isActive || isExploring
    ? "#00E5FF" // Neon cyan for active exploring
    : "#3a6095"; // Default tech road color

  const glowWidth = isShortest ? 8 : isActive ? 5 : 2;
  const lineOpacity = isDimmed ? 0.15 : opacity;

  // Animated photon traffic along the road
  const travelProgress = ((frame * 2.5) % 100) / 100;
  const photonX = from.x + dx * travelProgress;
  const photonY = from.y + dy * travelProgress;

  // Measurement caliper bracket points
  const tagW = 76;
  const tagH = 30;

  return (
    <g opacity={lineOpacity}>
      {/* 1. Underlying Dark Road Casing */}
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke="#060f22"
        strokeWidth={isShortest ? 18 : 12}
        strokeLinecap="round"
        opacity={0.8}
      />

      {/* 2. Outer Glow Layer for Active / Shortest Path */}
      {(isShortest || isActive || isExploring) && (
        <line
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          stroke={roadColor}
          strokeWidth={glowWidth * 2.2}
          strokeLinecap="round"
          opacity={isShortest ? 0.45 : 0.25}
          style={{
            filter: `drop-shadow(0 0 16px ${roadColor})`,
          }}
        />
      )}

      {/* 3. Main Center Laser Line */}
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={roadColor}
        strokeWidth={isShortest ? 4.5 : isActive ? 3 : 1.8}
        strokeDasharray={isShortest ? "none" : isActive ? "8 4" : "6 6"}
        strokeLinecap="round"
        style={{
          filter:
            isShortest || isActive
              ? `drop-shadow(0 0 10px ${roadColor})`
              : "none",
        }}
      />

      {/* 4. Animated Data / Vehicle Photon Packet */}
      {(isActive || isExploring || isShortest) && (
        <g>
          <circle
            cx={photonX}
            cy={photonY}
            r={isShortest ? 6 : 4.5}
            fill={roadColor}
            style={{
              filter: `drop-shadow(0 0 12px ${roadColor})`,
            }}
          />
          {/* Subtle Trail behind photon */}
          <line
            x1={photonX - (dx / length) * 18}
            y1={photonY - (dy / length) * 18}
            x2={photonX}
            y2={photonY}
            stroke={roadColor}
            strokeWidth={isShortest ? 4 : 2.5}
            strokeLinecap="round"
            opacity={0.7}
          />
        </g>
      )}

      {/* 5. Measurement Caliper Bracket & Distance Label */}
      <g transform={`translate(${midX}, ${midY + labelOffsetY})`}>
        {/* Caliper Bracket Frame */}
        <rect
          x={-tagW / 2}
          y={-tagH / 2}
          width={tagW}
          height={tagH}
          rx={6}
          fill="#050d20"
          fillOpacity={0.94}
          stroke={isShortest ? "#C6F36B" : isActive ? "#00E5FF" : "rgba(0, 229, 255, 0.4)"}
          strokeWidth={isShortest ? 2 : 1.2}
          style={{
            filter:
              isShortest || isActive
                ? `drop-shadow(0 0 12px ${roadColor}55)`
                : "none",
          }}
        />

        {/* Left Tech Bracket */}
        <line
          x1={-tagW / 2 + 5}
          y1={-tagH / 2 + 4}
          x2={-tagW / 2 + 5}
          y2={tagH / 2 - 4}
          stroke={roadColor}
          strokeWidth={2}
          opacity={0.8}
        />

        {/* Right Tech Bracket */}
        <line
          x1={tagW / 2 - 5}
          y1={-tagH / 2 + 4}
          x2={tagW / 2 - 5}
          y2={tagH / 2 - 4}
          stroke={roadColor}
          strokeWidth={2}
          opacity={0.8}
        />

        {/* Weight Text (e.g. "4 MIN", "1 MIN") */}
        <text
          x={0}
          y={5}
          fill={isShortest ? "#C6F36B" : isActive ? "#00E5FF" : "#E2EEFF"}
          fontSize={13}
          fontWeight={900}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
          letterSpacing={1.2}
        >
          {weight} MIN
        </text>
      </g>
    </g>
  );
};

