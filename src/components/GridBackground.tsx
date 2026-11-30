
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

const PARTICLES = [
  { x: 8, y: 15, size: 3, speed: 0.7 },
  { x: 88, y: 20, size: 4, speed: 0.5 },
  { x: 22, y: 72, size: 3, speed: 0.8 },
  { x: 75, y: 83, size: 4, speed: 0.6 },
  { x: 52, y: 10, size: 2, speed: 0.9 },
  { x: 94, y: 57, size: 3, speed: 0.4 },
  { x: 12, y: 91, size: 2, speed: 0.7 },
  { x: 63, y: 45, size: 3, speed: 0.5 },
  { x: 39, y: 88, size: 4, speed: 0.6 },
  { x: 81, y: 38, size: 2, speed: 0.8 },
  { x: 30, y: 28, size: 3, speed: 0.5 },
  { x: 68, y: 68, size: 2, speed: 0.9 },
];

const GridBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drift = (frame / fps) * 7;

  const limePulse = interpolate(
    Math.sin(frame / 45),
    [-1, 1],
    [0.12, 0.25]
  );

  const violetPulse = interpolate(
    Math.sin(frame / 55 + 2),
    [-1, 1],
    [0.10, 0.22]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111820",
        overflow: "hidden",
      }}
    >
      {/* Base atmospheric lighting */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 15% 18%, rgba(198,243,107,${limePulse}) 0%, transparent 38%),
            radial-gradient(ellipse at 88% 72%, rgba(154,139,255,${violetPulse}) 0%, transparent 40%),
            radial-gradient(ellipse at 50% 50%, rgba(40,55,70,0.3) 0%, transparent 65%)
          `,
        }}
      />

      {/* Moving grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(220,230,235,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(220,230,235,0.045) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
          backgroundPosition: `${drift}px ${drift * 0.7}px`,
          opacity: 0.8,
        }}
      />

      {/* Central soft light */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 10%, rgba(5,9,14,0.32) 100%)",
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((particle, index) => {
        const movement = Math.sin(
          frame / (35 + index * 3) + index
        );

        const opacity = interpolate(
          Math.sin(frame / 30 + index),
          [-1, 1],
          [0.12, 0.65]
        );

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              backgroundColor:
                index % 3 === 0 ? "#C6F36B" : "#F5F3EB",
              opacity,
              transform: `translateY(${movement * 12}px)`,
              boxShadow:
                "0 0 10px rgba(198,243,107,0.35)",
            }}
          />
        );
      })}

      {/* Subtle bottom vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, transparent 65%, rgba(5,9,14,0.4) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export default GridBackground;
