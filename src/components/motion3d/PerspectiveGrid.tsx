import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../../brand/theme";

type Props = {
  speed?: number;
  glowColor?: string;
  gridOpacity?: number;
  tiltAngle?: number;
};

export const PerspectiveGrid: React.FC<Props> = ({
  speed = 1.0,
  glowColor = COLORS.cyan,
  gridOpacity = 0.45,
  tiltAngle = 62,
}) => {
  const frame = useCurrentFrame();

  // Moving grid lines forward to simulate infinite flight through space
  const gridOffset = (frame * 2.5 * speed) % 60;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        perspective: 900,
      }}
    >
      {/* 3D Tilted Grid Floor */}
      <div
        style={{
          position: "absolute",
          left: "-50%",
          width: "200%",
          top: "40%",
          height: "140%",
          transform: `rotateX(${tiltAngle}deg)`,
          transformOrigin: "50% 0%",
          backgroundImage: `
            linear-gradient(to right, ${glowColor}25 1px, transparent 1px),
            linear-gradient(to bottom, ${glowColor}25 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `0px ${gridOffset}px`,
          opacity: gridOpacity,
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Horizon Fog Glow */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "10%",
          right: "10%",
          height: "220px",
          background: `radial-gradient(ellipse at 50% 50%, ${COLORS.blue}40 0%, ${COLORS.bgNavy}20 50%, transparent 80%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Subtle Starfield / Floating Data Dust in Deep Background */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.5,
        }}
      >
        {[
          { cx: 120, cy: 180, r: 1.5 },
          { cx: 340, cy: 90, r: 1.2 },
          { cx: 890, cy: 140, r: 2.0 },
          { cx: 720, cy: 310, r: 1.5 },
          { cx: 200, cy: 450, r: 1.0 },
          { cx: 950, cy: 520, r: 1.8 },
          { cx: 480, cy: 260, r: 1.4 },
        ].map((pt, i) => {
          const pulse = 0.5 + 0.5 * Math.sin((frame / 20 + i) * Math.PI);
          return (
            <circle
              key={i}
              cx={pt.cx}
              cy={pt.cy}
              r={pt.r}
              fill={COLORS.cyan}
              opacity={0.3 + 0.5 * pulse}
            />
          );
        })}
      </svg>
    </div>
  );
};
