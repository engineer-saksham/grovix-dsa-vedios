import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS } from "../../brand/theme";

export type DayPrice = {
  day: string;
  price: number;
  dateStr: string;
};

type Props = {
  day: string;
  price: number;
  dateStr: string;
  index: number;
  x: number; // Center X in container
  baseY: number; // Ground Y in container
  width?: number; // Pillar width
  depth?: number; // Pillar depth skew
  unitHeight?: number; // Pixels per rupee
  emergeStartFrame?: number; // Frame when it starts rising
  isBuyHighlight?: boolean;
  isSellHighlight?: boolean;
  isActive?: boolean;
};

export const Pillar3D: React.FC<Props> = ({
  day,
  price,
  dateStr,
  index,
  x,
  baseY,
  width = 68,
  depth = 34,
  unitHeight = 42,
  emergeStartFrame = 0,
  isBuyHighlight = false,
  isSellHighlight = false,
  isActive = false,
}) => {
  const frame = useCurrentFrame();

  // Emerge / growth animation from the ground
  const progress = interpolate(
    frame,
    [emergeStartFrame, emergeStartFrame + 25],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const targetHeight = price * unitHeight;
  const currentHeight = targetHeight * progress;

  // Pulse animation for active / highlighted nodes
  const pulse = 0.85 + 0.15 * Math.sin((frame / 12 + index) * Math.PI);

  // Theme colors
  const primaryColor = isBuyHighlight
    ? "#C6F36B" // Electric Lime
    : isSellHighlight
    ? "#FFAA70" // Electric Amber
    : isActive
    ? COLORS.cyan
    : COLORS.blue;

  const glowBox = isBuyHighlight
    ? "0 0 35px rgba(198, 243, 107, 0.6), 0 0 15px rgba(198, 243, 107, 0.9)"
    : isSellHighlight
    ? "0 0 35px rgba(255, 170, 112, 0.6), 0 0 15px rgba(255, 170, 112, 0.9)"
    : `0 0 25px ${primaryColor}40`;

  // Isometric 3D points
  // Base center is at (x, baseY)
  const halfW = width / 2;
  const halfD = depth / 2;

  // Top center is at (x, baseY - currentHeight)
  const topY = baseY - currentHeight;

  // SVG coordinates for 3D isometric pillar:
  // Top Face vertices (diamond):
  // T_front: (x, topY + halfD)
  // T_back:  (x, topY - halfD)
  // T_left:  (x - halfW, topY)
  // T_right: (x + halfW, topY)
  //
  // Bottom Face vertices:
  // B_front: (x, baseY + halfD)
  // B_left:  (x - halfW, baseY)
  // B_right: (x + halfW, baseY)

  return (
    <g style={{ opacity: progress > 0.05 ? 1 : 0 }}>
      {/* 3D Base Ground Glow Ring */}
      <ellipse
        cx={x}
        cy={baseY}
        rx={halfW + 12}
        ry={halfD + 6}
        fill="none"
        stroke={primaryColor}
        strokeWidth={isBuyHighlight || isSellHighlight ? 2.5 : 1}
        opacity={0.3 + 0.3 * pulse}
        style={{ filter: `drop-shadow(0 0 8px ${primaryColor})` }}
      />

      {/* Left Wall (dark translucent glass) */}
      <polygon
        points={`
          ${x - halfW},${topY}
          ${x},${topY + halfD}
          ${x},${baseY + halfD}
          ${x - halfW},${baseY}
        `}
        fill="#091428"
        fillOpacity={0.85}
        stroke={primaryColor}
        strokeWidth={1.5}
        strokeOpacity={0.7}
      />

      {/* Right Wall (lighter translucent glass with internal reflection) */}
      <polygon
        points={`
          ${x},${topY + halfD}
          ${x + halfW},${topY}
          ${x + halfW},${baseY}
          ${x},${baseY + halfD}
        `}
        fill="#0f2244"
        fillOpacity={0.88}
        stroke={primaryColor}
        strokeWidth={1.5}
        strokeOpacity={0.9}
      />

      {/* Internal Glowing Core Laser Line inside pillar */}
      <line
        x1={x}
        y1={baseY + halfD}
        x2={x}
        y2={topY + halfD}
        stroke={primaryColor}
        strokeWidth={2}
        strokeDasharray="4 4"
        opacity={0.8}
      />

      {/* Top Face Cap (illuminated diamond) */}
      <polygon
        points={`
          ${x},${topY - halfD}
          ${x + halfW},${topY}
          ${x},${topY + halfD}
          ${x - halfW},${topY}
        `}
        fill={isBuyHighlight ? "#C6F36B" : isSellHighlight ? "#FFAA70" : "#1a386b"}
        fillOpacity={isBuyHighlight || isSellHighlight ? 0.95 : 0.8}
        stroke={primaryColor}
        strokeWidth={2}
        style={{
          filter:
            isBuyHighlight || isSellHighlight
              ? `drop-shadow(0 0 16px ${primaryColor})`
              : "none",
        }}
      />

      {/* Glowing Energy Node Sphere at Pillar Top */}
      <circle
        cx={x}
        cy={topY}
        r={isBuyHighlight || isSellHighlight ? 8 * pulse : 6}
        fill={isBuyHighlight ? "#C6F36B" : isSellHighlight ? "#FFAA70" : COLORS.cyan}
        style={{ filter: `drop-shadow(0 0 12px ${primaryColor})` }}
      />

      {/* Price Badge Floating Above Pillar */}
      {progress > 0.6 && (
        <g transform={`translate(${x}, ${topY - halfD - 30})`}>
          <rect
            x={-34}
            y={-14}
            width={68}
            height={28}
            rx={8}
            fill="#060e20"
            stroke={primaryColor}
            strokeWidth={isBuyHighlight || isSellHighlight ? 2 : 1}
            style={{
              filter: `drop-shadow(${glowBox})`,
            }}
          />
          <text
            x={0}
            y={5}
            fill={isBuyHighlight ? "#C6F36B" : isSellHighlight ? "#FFAA70" : COLORS.white}
            fontSize={15}
            fontWeight={900}
            fontFamily="'Segoe UI', Roboto, sans-serif"
            textAnchor="middle"
          >
            ₹{price}
          </text>
        </g>
      )}

      {/* Day Label on Floor Ground Axis */}
      <g transform={`translate(${x}, ${baseY + halfD + 26})`}>
        <text
          x={0}
          y={0}
          fill={isActive || isBuyHighlight || isSellHighlight ? primaryColor : COLORS.muted}
          fontSize={14}
          fontWeight={800}
          letterSpacing={1.5}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
        >
          {day}
        </text>
        <text
          x={0}
          y={16}
          fill="rgba(255, 255, 255, 0.4)"
          fontSize={11}
          fontFamily="'Segoe UI', Roboto, sans-serif"
          textAnchor="middle"
        >
          {dateStr}
        </text>
      </g>
    </g>
  );
};

