import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type DocumentaryCaptionProps = {
  act: string;
  title: string;
  subtitle: string;
  startFrame?: number;
  duration?: number;
};

export const DocumentaryCaption: React.FC<DocumentaryCaptionProps> = ({
  act,
  title,
  subtitle,
  startFrame = 0,
  duration = 240,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const opacity = interpolate(
    localFrame,
    [0, 15, Math.max(15, duration - 15), duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(
    localFrame,
    [0, 15],
    [15, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        right: 50,
        bottom: 80,
        padding: "20px 26px",
        borderRadius: 14,
        background: "rgba(13, 17, 23, 0.92)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(12px)",
        opacity,
        transform: `translateY(${translateY}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            color: "#C6F36B",
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          {act}
        </span>
        <span style={{ color: "rgba(255,255,255,0.25)" }}>·</span>
        <span
          style={{
            color: "#F5F3EB",
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          color: "#9AA5B1",
          fontSize: 16,
          lineHeight: 1.4,
          fontWeight: 400,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

