// File: src/components/SocialIcon.tsx
import React from "react";

export const SocialIcon: React.FC<{
  size: number;
  draw: number; // 0 se 1: outline kitni bani
  fill: number; // 0 se 1: white se gradient
  gradientId: string; // har icon ka alag naam
}> = ({ size, draw, fill, gradientId }) => {
  const shapes = (stroke: string) => (
    <g fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="butt">
      <rect
        x={2}
        y={2}
        width={20}
        height={20}
        rx={6}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
      <circle
        cx={12}
        cy={12}
        r={4.5}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
    </g>
  );

  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={2}
          y1={22}
          x2={22}
          y2={2}
        >
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="30%" stopColor="#fa7e1e" />
          <stop offset="55%" stopColor="#d62976" />
          <stop offset="80%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>

      <g opacity={1 - fill}>
        {shapes("#ffffff")}
        <circle cx={17.5} cy={6.5} r={1.3} fill="#ffffff" opacity={draw} />
      </g>

      <g opacity={fill}>
        {shapes(`url(#${gradientId})`)}
        <circle
          cx={17.5}
          cy={6.5}
          r={1.3}
          fill={`url(#${gradientId})`}
          opacity={draw}
        />
      </g>
    </svg>
  );
};