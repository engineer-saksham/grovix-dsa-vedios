import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";

interface Spark {
  id: number;
  x: number;
  speedY: number;
  size: number;
  phase: number;
  wobbleSpeed: number;
}

export const GoldenSparks: React.FC<{ count?: number; opacity?: number }> = ({
  count = 45,
  opacity = 0.8,
}) => {
  const frame = useCurrentFrame();

  const sparks = useMemo<Spark[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (i * 24.3) % 1080,
      speedY: 1.2 + ((i * 1.7) % 2.2),
      size: 4 + ((i * 3.5) % 8),
      phase: (i * 1.3) % (Math.PI * 2),
      wobbleSpeed: 0.03 + ((i * 0.01) % 0.04),
    }));
  }, [count]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        opacity,
        zIndex: 22,
        mixBlendMode: "screen",
      }}
    >
      {sparks.map((s) => {
        const rawY = 2000 - ((frame * s.speedY + s.id * 85) % 2200);
        const y = rawY;
        const x = s.x + Math.sin(frame * s.wobbleSpeed + s.phase) * 20;
        const sparkle = 0.5 + 0.5 * Math.sin(frame * 0.15 + s.id);

        return (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              borderRadius: "50%",
              backgroundColor: "#FFF2A3",
              boxShadow: `0 0 ${s.size * 2}px #FFD700, 0 0 ${s.size * 4}px #FF9900`,
              opacity: sparkle,
            }}
          />
        );
      })}
    </div>
  );
};
