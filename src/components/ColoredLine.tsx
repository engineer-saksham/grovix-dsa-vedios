// File: src/components/ColoredLine.tsx
import React from "react";
import type { Line } from "../data/interviewCard";

export const ColoredLine: React.FC<{ line: Line; defaultColor?: string }> = ({
  line,
  defaultColor = "#f0f0f0",
}) => {
  return (
    <span style={{ whiteSpace: "pre" }}>
      {line.map((seg, i) => (
        <span key={i} style={{ color: seg.color ?? defaultColor }}>
          {seg.text}
        </span>
      ))}
    </span>
  );
};