import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS } from "../../brand/theme";

type Point = {
  x: number;
  y: number;
};

type Props = {
  points: Point[]; // Coordinates of the tops of the pillars
  startFrame?: number;
  duration?: number;
  color?: string;
  glowColor?: string;
};

export const LaserPath3D: React.FC<Props> = ({
  points,
  startFrame = 0,
  duration = 90,
  color = COLORS.cyan,
  glowColor = "#00e5ff",
}) => {
  const frame = useCurrentFrame();

  // Progress of laser drawing along the path: 0 to 1
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (points.length < 2 || progress <= 0) return null;

  // Build SVG smooth path between points
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpX1 = prev.x + (curr.x - prev.x) * 0.45;
    const cpY1 = prev.y;
    const cpX2 = prev.x + (curr.x - prev.x) * 0.55;
    const cpY2 = curr.y;
    pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`;
  }

  // Calculate approximate total length
  let approxLength = 0;
  for (let i = 1; i < points.length; i++) {
    approxLength += Math.hypot(
      points[i].x - points[i - 1].x,
      points[i].y - points[i - 1].y
    );
  }
  // add curve overhead
  approxLength *= 1.15;

  const strokeDashoffset = approxLength * (1 - progress);

  // Calculate position of the glowing head
  // Interpolate segment based on progress
  const totalSegments = points.length - 1;
  const currentSegFloat = progress * totalSegments;
  const segIdx = Math.min(totalSegments - 1, Math.floor(currentSegFloat));
  const segT = currentSegFloat - segIdx;
  const pA = points[segIdx];
  const pB = points[segIdx + 1] || pA;
  const headX = pA.x + (pB.x - pA.x) * segT;
  const headY = pA.y + (pB.y - pA.y) * segT;

  const pulse = 0.8 + 0.2 * Math.sin((frame / 8) * Math.PI);

  return (
    <g>
      <defs>
        <filter id="laserGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur1" />
          <feGaussianBlur stdDeviation="14" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Wide Ambient Glow Tube */}
      <path
        d={pathD}
        fill="none"
        stroke={glowColor}
        strokeWidth={10}
        strokeOpacity={0.3}
        strokeDasharray={approxLength}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        filter="url(#laserGlowFilter)"
      />

      {/* Core Laser Beam */}
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={3.5}
        strokeDasharray={approxLength}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        style={{
          filter: `drop-shadow(0 0 12px ${glowColor})`,
        }}
      />

      {/* Inner Pure White Light Filament */}
      <path
        d={pathD}
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.5}
        strokeDasharray={approxLength}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        opacity={0.9}
      />

      {/* Leading Glowing Energy Head */}
      {progress > 0 && progress < 1 && (
        <g transform={`translate(${headX}, ${headY})`}>
          <circle
            r={14 * pulse}
            fill="none"
            stroke={glowColor}
            strokeWidth={2}
            opacity={0.8}
            style={{ filter: `drop-shadow(0 0 10px ${glowColor})` }}
          />
          <circle
            r={6}
            fill="#ffffff"
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </g>
      )}
    </g>
  );
};

