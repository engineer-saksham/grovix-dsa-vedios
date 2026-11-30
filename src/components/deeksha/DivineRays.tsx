import React from "react";
import { useCurrentFrame } from "remotion";

export const DivineRays: React.FC<{ opacity?: number }> = ({ opacity = 0.55 }) => {
  const frame = useCurrentFrame();
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.05);
  const rot = frame * 0.08;

  return (
    <div
      style={{
        position: "absolute",
        top: -400,
        left: "50%",
        transform: `translateX(-50%) rotate(${rot}deg) scale(${pulse})`,
        width: 1800,
        height: 1800,
        pointerEvents: "none",
        mixBlendMode: "screen",
        opacity,
        zIndex: 15,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `conic-gradient(
            from 0deg at 50% 50%,
            transparent 0deg,
            rgba(255, 230, 160, 0.45) 15deg,
            transparent 30deg,
            rgba(255, 215, 0, 0.4) 45deg,
            transparent 60deg,
            rgba(255, 240, 190, 0.5) 75deg,
            transparent 90deg,
            rgba(255, 220, 130, 0.4) 115deg,
            transparent 135deg,
            rgba(255, 235, 170, 0.5) 155deg,
            transparent 180deg,
            rgba(255, 215, 0, 0.45) 205deg,
            transparent 225deg,
            rgba(255, 245, 195, 0.5) 245deg,
            transparent 270deg,
            rgba(255, 225, 140, 0.4) 300deg,
            transparent 330deg,
            rgba(255, 230, 160, 0.45) 345deg,
            transparent 360deg
          )`,
          borderRadius: "50%",
          filter: "blur(25px)",
        }}
      />
    </div>
  );
};
