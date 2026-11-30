import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";

interface Petal {
  id: number;
  startX: number;
  speedY: number;
  swayFreq: number;
  swayAmp: number;
  rotSpeed: number;
  scale: number;
  color: string;
}

export const RosePetals: React.FC<{ count?: number; opacity?: number }> = ({
  count = 25,
  opacity = 0.85,
}) => {
  const frame = useCurrentFrame();

  const petals = useMemo<Petal[]>(() => {
    const colors = [
      "linear-gradient(135deg, #e11d48, #be123c)",
      "linear-gradient(135deg, #f43f5e, #e11d48)",
      "linear-gradient(135deg, #fb7185, #f43f5e)",
      "linear-gradient(135deg, #fda4af, #f43f5e)",
    ];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      startX: ((i * 137.5) % 1080),
      speedY: 2.2 + ((i * 3.7) % 2.5),
      swayFreq: 0.02 + ((i * 0.007) % 0.02),
      swayAmp: 25 + ((i * 9) % 35),
      rotSpeed: 0.8 + ((i * 0.5) % 1.5),
      scale: 0.7 + ((i * 0.15) % 0.6),
      color: colors[i % colors.length],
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
        zIndex: 20,
      }}
    >
      {petals.map((p) => {
        const rawY = (frame * p.speedY + p.id * 120) % 2200;
        const y = rawY - 200;
        const x = p.startX + Math.sin(frame * p.swayFreq + p.id) * p.swayAmp;
        const rotZ = frame * p.rotSpeed + p.id * 45;
        const rotY = Math.sin(frame * 0.03 + p.id) * 60;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              width: "28px",
              height: "36px",
              background: p.color,
              borderRadius: "50% 0 50% 50%",
              transform: `scale(${p.scale}) rotateZ(${rotZ}deg) rotateY(${rotY}deg)`,
              boxShadow: "0 4px 10px rgba(190, 18, 60, 0.4)",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
            }}
          />
        );
      })}
    </div>
  );
};
