import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type DialogueBarProps = {
  text: string;
  startFrame?: number;
  accent?: string;
  duration?: number;
};

export const DialogueBar: React.FC<DialogueBarProps> = ({
  text,
  startFrame = 0,
  accent = "#C6F36B",
  duration,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const opacity = duration
    ? interpolate(localFrame, [0, 10, Math.max(10, duration - 15), duration], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(localFrame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const translateY = interpolate(localFrame, [0, 12], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        bottom: 100,
        padding: "22px 26px",
        display: "flex",
        alignItems: "center",
        gap: 17,
        borderRadius: 18,
        background: "rgba(17, 24, 32, 0.94)",
        border: "1px solid rgba(255,255,255,0.13)",
        boxShadow: "0 12px 35px rgba(0,0,0,0.28)",
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 5,
          alignSelf: "stretch",
          minHeight: 38,
          borderRadius: 5,
          background: accent,
          flexShrink: 0,
        }}
      />

      <div
        style={{
          color: "#F5F3EB",
          fontSize: 25,
          fontWeight: 600,
          lineHeight: 1.4,
          letterSpacing: 0.2,
        }}
      >
        {text}
      </div>
    </div>
  );
};
