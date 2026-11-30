// File: src/components/Avatar.tsx
import React from "react";
import type { Speaker } from "../data/interviewCard";

const GREY = "#9a9a9a";
const DARK = "#000000";

export const Avatar: React.FC<{ speaker: Speaker; size?: number }> = ({
  speaker,
  size = 70,
}) => {
  const width = size * (60 / 70);

  const glasses = (
    <g fill="none" stroke={DARK} strokeWidth={1.8}>
      <circle cx={24} cy={18} r={4.5} />
      <circle cx={36} cy={18} r={4.5} />
      <line x1={28.5} y1={18} x2={31.5} y2={18} />
    </g>
  );

  return (
    <svg width={width} height={size} viewBox="0 0 60 70">
      {speaker === "interviewer" && (
        <g>
          <ellipse cx={30} cy={18} rx={12} ry={14} fill={GREY} />
          {glasses}
          <path d="M4 70 C4 50 14 40 30 40 C46 40 56 50 56 70 Z" fill={GREY} />
          <polygon points="30,42 26,48 30,64 34,48" fill={DARK} />
        </g>
      )}

      {speaker === "candidate1" && (
        <g>
          <circle cx={30} cy={20} r={13} fill={GREY} />
          <path d="M4 70 C4 50 14 40 30 40 C46 40 56 50 56 70 Z" fill={GREY} />
        </g>
      )}

      {speaker === "candidate2" && (
        <g>
          <ellipse cx={30} cy={16} rx={12} ry={14} fill={GREY} />
          {glasses}
          <path d="M6 50 C6 40 16 36 30 36 C44 36 54 40 54 50 Z" fill={GREY} />
          <rect x={6} y={48} width={48} height={20} rx={3} fill={GREY} />
          <text
            x={30}
            y={62}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fontFamily="monospace"
            fill={DARK}
          >
            {"</>"}
          </text>
        </g>
      )}
    </svg>
  );
};