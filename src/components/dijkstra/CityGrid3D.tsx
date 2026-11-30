import React from "react";
import { useCurrentFrame } from "remotion";

export const CityGrid3D: React.FC = () => {
  const frame = useCurrentFrame();

  const gridOffset = (frame * 1.2) % 60;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Deep Cyber Horizon Radial Glow */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1200,
          height: 1200,
          background:
            "radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, rgba(9, 32, 74, 0.25) 45%, transparent 75%)",
          filter: "blur(60px)",
        }}
      />

      {/* 3D Perspective Ground Plane */}
      <div
        style={{
          position: "absolute",
          bottom: -200,
          left: -400,
          width: 1880,
          height: 1500,
          transform: "perspective(900px) rotateX(56deg)",
          transformOrigin: "center bottom",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 229, 255, 0.18) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(0, 229, 255, 0.18) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `0px ${gridOffset}px`,
          maskImage: "linear-gradient(to top, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
        }}
      />

      {/* Cyber City Floor Concentric Target Rings */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          left: "50%",
          transform: "translateX(-50%) perspective(900px) rotateX(56deg)",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: "2px solid rgba(0, 229, 255, 0.22)",
          boxShadow: "0 0 50px rgba(0, 229, 255, 0.15)",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 400,
          left: "50%",
          transform: "translateX(-50%) perspective(900px) rotateX(56deg)",
          width: 550,
          height: 550,
          borderRadius: "50%",
          border: "1.5px dashed rgba(198, 243, 107, 0.25)",
        }}
      />

      {/* Ambient floating tech dust particles */}
      {[...Array(16)].map((_, i) => {
        const x = (i * 67 + 35) % 1000 + 40;
        const speed = 0.5 + (i % 3) * 0.4;
        const y = 1920 - ((frame * speed * 2 + i * 110) % 1920);
        const opacity = 0.2 + 0.3 * Math.sin(frame / 15 + i);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: i % 2 === 0 ? 3 : 2,
              height: i % 2 === 0 ? 3 : 2,
              borderRadius: "50%",
              backgroundColor: i % 3 === 0 ? "#C6F36B" : "#00E5FF",
              opacity,
              boxShadow: `0 0 8px ${i % 3 === 0 ? "#C6F36B" : "#00E5FF"}`,
            }}
          />
        );
      })}
    </div>
  );
};

