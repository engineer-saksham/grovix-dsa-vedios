import React from "react";
import { useCurrentFrame } from "remotion";

export type CityNodeData = {
  id: string; // e.g. "HOME", "JUNCTION", "MARKET", "HOSPITAL", "STATION"
  label: string; // e.g. "YOUR HOME", "MAIN ROAD JUNCTION", "CITY MARKET", etc.
  icon: string; // 🏠, 🛣️, 🏬, 🏥, 🚆
  x: number;
  y: number;
  height?: number; // building height in px
  dist: number | string; // 0, 1, 3, 4, 6, 7, 10 or "∞"
  prevDist?: number | string; // if updated, show transition
  isStart?: boolean;
  isDest?: boolean;
  isActive?: boolean;
  isVisited?: boolean;
  isFinalPath?: boolean;
};

export const CityNode3D: React.FC<CityNodeData> = ({
  id,
  label,
  icon,
  x,
  y,
  height = 95,
  dist,
  prevDist,
  isStart = false,
  isDest = false,
  isActive = false,
  isVisited = false,
  isFinalPath = false,
}) => {
  const frame = useCurrentFrame();

  const pulse = 0.85 + 0.15 * Math.sin(frame / 12);
  const ringScale = 1.0 + 0.15 * Math.sin(frame / 10);

  // Primary node color
  const nodeColor = isFinalPath
    ? "#C6F36B" // Lime highlight
    : isActive
    ? "#C6F36B" // Active currently explored
    : isVisited
    ? "#00E5FF" // Visited / settled
    : isDest
    ? "#FFAA70" // Destination gold
    : isStart
    ? "#C6F36B"
    : "#00E5FF";

  // 3D Isometric building geometry
  const width = 72;
  const depth = 36;
  const halfW = width / 2;
  const halfD = depth / 2;
  const topY = y - height;

  return (
    <g>
      {/* 1. Ground Placement Ring */}
      <ellipse
        cx={x}
        cy={y}
        rx={halfW + 18}
        ry={halfD + 10}
        fill="none"
        stroke={nodeColor}
        strokeWidth={isActive || isFinalPath ? 2.5 : 1.2}
        opacity={0.35 + 0.35 * pulse}
        style={{ filter: `drop-shadow(0 0 12px ${nodeColor})` }}
      />

      {/* Active Pulse Radar Wave */}
      {isActive && (
        <ellipse
          cx={x}
          cy={y}
          rx={(halfW + 24) * ringScale}
          ry={(halfD + 14) * ringScale}
          fill="none"
          stroke="#C6F36B"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          opacity={0.7}
        />
      )}

      {/* 2. Vertical Light Beacon (When Active or Final Path) */}
      {(isActive || isFinalPath) && (
        <line
          x1={x}
          y1={y}
          x2={x}
          y2={y - 360}
          stroke={nodeColor}
          strokeWidth={2.5}
          strokeDasharray="8 4"
          opacity={0.65}
          style={{ filter: `drop-shadow(0 0 16px ${nodeColor})` }}
        />
      )}

      {/* 3. Isometric Building Walls */}
      {/* Left Wall (dark glass) */}
      <polygon
        points={`
          ${x - halfW},${topY}
          ${x},${topY + halfD}
          ${x},${y + halfD}
          ${x - halfW},${y}
        `}
        fill="#08142b"
        fillOpacity={0.92}
        stroke={nodeColor}
        strokeWidth={1.5}
        strokeOpacity={0.7}
      />

      {/* Right Wall (light translucent glass) */}
      <polygon
        points={`
          ${x},${topY + halfD}
          ${x + halfW},${topY}
          ${x + halfW},${y}
          ${x},${y + halfD}
        `}
        fill="#0f2650"
        fillOpacity={0.94}
        stroke={nodeColor}
        strokeWidth={1.5}
        strokeOpacity={0.85}
      />

      {/* Internal Core Energy Beam */}
      <line
        x1={x}
        y1={y + halfD}
        x2={x}
        y2={topY + halfD}
        stroke={nodeColor}
        strokeWidth={2}
        strokeDasharray="4 4"
        opacity={0.75}
      />

      {/* Top Roof Cap (illuminated diamond) */}
      <polygon
        points={`
          ${x},${topY - halfD}
          ${x + halfW},${topY}
          ${x},${topY + halfD}
          ${x - halfW},${topY}
        `}
        fill={isActive || isFinalPath ? nodeColor : "#1a3b75"}
        fillOpacity={isActive || isFinalPath ? 0.95 : 0.85}
        stroke={nodeColor}
        strokeWidth={2}
        style={{
          filter:
            isActive || isFinalPath
              ? `drop-shadow(0 0 16px ${nodeColor})`
              : "none",
        }}
      />

      {/* Roof Spire Beacon & Landmark Icon */}
      <line
        x1={x}
        y1={topY}
        x2={x}
        y2={topY - 26}
        stroke={nodeColor}
        strokeWidth={2}
      />
      <circle
        cx={x}
        cy={topY - 26}
        r={isActive || isFinalPath ? 8 * pulse : 6}
        fill={nodeColor}
        style={{ filter: `drop-shadow(0 0 10px ${nodeColor})` }}
      />

      {/* Landmark Emoji Icon floating beside spire */}
      <text
        x={x}
        y={topY - 34}
        fontSize={24}
        textAnchor="middle"
        style={{
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.8))",
        }}
      >
        {icon}
      </text>

      {/* 4. Floating 3D Distance Status Badge Above Node */}
      <g transform={`translate(${x}, ${topY - 76})`}>
        <rect
          x={-55}
          y={-20}
          width={110}
          height={40}
          rx={12}
          fill="#060e22"
          stroke={nodeColor}
          strokeWidth={isActive || isFinalPath ? 2.5 : 1.5}
          style={{
            filter: `drop-shadow(0 0 20px ${nodeColor}60)`,
          }}
        />

        {/* Node Short ID: "HOME", "JUNCTION", "MARKET"... */}
        <text
          x={-28}
          y={6}
          fill="#FFFFFF"
          fontSize={13}
          fontWeight={900}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
          letterSpacing={1}
        >
          {id}
        </text>

        <line
          x1={-4}
          y1={-14}
          x2={-4}
          y2={14}
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={1}
        />

        {/* Current Distance Value: "0", "∞", "1m", "3m", "4m", "7m" */}
        <text
          x={25}
          y={6}
          fill={nodeColor}
          fontSize={16}
          fontWeight={900}
          fontFamily="'Segoe UI', Roboto, monospace"
          textAnchor="middle"
        >
          {dist}
        </text>
      </g>

      {/* Previous Dist Crossed Out if updated */}
      {prevDist !== undefined && prevDist !== dist && (
        <g transform={`translate(${x + 68}, ${topY - 76})`}>
          <text
            x={0}
            y={6}
            fill="#FF5577"
            fontSize={13}
            fontWeight={900}
            fontFamily="'Segoe UI', Roboto, monospace"
          >
            <s>{prevDist}</s>
          </text>
        </g>
      )}

      {/* 5. Sub-label on ground plane */}
      <g transform={`translate(${x}, ${y + halfD + 28})`}>
        <rect
          x={-90}
          y={-14}
          width={180}
          height={28}
          rx={8}
          fill="rgba(3, 8, 20, 0.85)"
          stroke={isActive || isFinalPath ? nodeColor : "rgba(0, 229, 255, 0.25)"}
          strokeWidth={1}
        />
        <text
          x={0}
          y={5}
          fill={isActive || isFinalPath ? nodeColor : "rgba(255, 255, 255, 0.9)"}
          fontSize={12}
          fontWeight={800}
          letterSpacing={1.2}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
        >
          {label}
        </text>
      </g>
    </g>
  );
};

