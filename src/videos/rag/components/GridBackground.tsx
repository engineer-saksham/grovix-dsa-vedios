import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { RAG_THEME } from "../theme";

export const GridBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const glowX = interpolate(Math.sin(frame * 0.02), [-1, 1], [40, 60]);
  const glowY = interpolate(Math.cos(frame * 0.015), [-1, 1], [25, 45]);
  const gridOffsetY = (frame * 1.2) % 60;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: RAG_THEME.bg,
        overflow: "hidden",
      }}
    >
      {/* Dynamic Radial Ambient Lights */}
      <div
        style={{
          position: "absolute",
          width: "1200px",
          height: "1200px",
          borderRadius: "50%",
          left: `${glowX}%`,
          top: `${glowY}%`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, rgba(59, 130, 246, 0.08) 40%, transparent 70%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          left: "20%",
          top: "80%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 65%)`,
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Cyber Grid Lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `0px ${gridOffsetY}px`,
          opacity: 0.75,
        }}
      />

      {/* Hexagonal / Dot Accent Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(rgba(56, 189, 248, 0.18) 1.5px, transparent 1.5px)`,
          backgroundSize: "60px 60px",
          backgroundPosition: `0px ${gridOffsetY}px`,
          opacity: 0.45,
        }}
      />

      {/* Vignette Edge Shading */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 40%, rgba(2, 6, 23, 0.85) 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
