import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

type PrimitiveItem = {
  type: string;
  bytes: string;
  example: string;
  color: string;
};

const PRIMITIVES: PrimitiveItem[] = [
  { type: "int", bytes: "4 Bytes (32-bit)", example: "42", color: "#00E5FF" },
  { type: "char", bytes: "2 Bytes (Unicode)", example: "'A'", color: "#9A8BFF" },
  { type: "boolean", bytes: "1 Bit Flag", example: "true", color: "#C6F36B" },
  { type: "double", bytes: "8 Bytes (64-bit)", example: "3.14", color: "#FFAA70" },
];

export const PrimitiveDataCubes3D: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const entrance = interpolate(
    frame,
    [startFrame, startFrame + 25],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.5)),
    }
  );

  if (entrance <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      {/* Category Banner */}
      <div
        style={{
          padding: "8px 24px",
          borderRadius: 24,
          backgroundColor: "rgba(6, 14, 30, 0.92)",
          border: "1.5px solid rgba(255, 51, 102, 0.6)",
          boxShadow: "0 0 30px rgba(255, 51, 102, 0.3)",
          marginBottom: 26,
          opacity: entrance,
          transform: `scale(${entrance})`,
        }}
      >
        <span
          style={{
            color: "#FF3366",
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: 3,
          }}
        >
          ▲ 8 PRIMITIVE TYPES (STACK MEMORY · NOT OBJECTS)
        </span>
      </div>

      {/* 4 Interactive 3D Primitive Data Blocks */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 20,
          width: "88%",
          maxWidth: 900,
        }}
      >
        {PRIMITIVES.map((prim, idx) => {
          const itemDelay = startFrame + idx * 6;
          const itemProgress = interpolate(
            frame,
            [itemDelay, itemDelay + 20],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            }
          );

          const floatY = Math.sin((frame / 12 + idx) * Math.PI) * 4;

          return (
            <div
              key={prim.type}
              style={{
                opacity: itemProgress,
                transform: `translateY(${floatY}px) scale(${itemProgress})`,
                padding: "20px 22px",
                borderRadius: 18,
                backgroundColor: "rgba(6, 14, 32, 0.94)",
                border: `2px solid ${prim.color}`,
                boxShadow: `0 12px 35px rgba(0,0,0,0.7), 0 0 25px ${prim.color}40`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: prim.color,
                    fontSize: 28,
                    fontWeight: 900,
                    fontFamily: "'Fira Code', 'Courier New', monospace",
                  }}
                >
                  {prim.type}
                </span>
                <span
                  style={{
                    color: "rgba(255, 255, 255, 0.5)",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 1,
                  }}
                >
                  {prim.bytes}
                </span>
              </div>

              {/* Memory Visualizer Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  padding: "8px 14px",
                  borderRadius: 10,
                  marginTop: 4,
                }}
              >
                <span style={{ color: "#8FA3C7", fontSize: 13, fontWeight: 600 }}>
                  Raw Value:
                </span>
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: 18,
                    fontWeight: 900,
                    fontFamily: "'Fira Code', monospace",
                  }}
                >
                  {prim.example}
                </span>
              </div>

              {/* Stack Architecture Tag */}
              <div
                style={{
                  color: "#FF8E8E",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>✕ No Methods</span>
                <span>•</span>
                <span>✕ No Reference</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Limitation Caption */}
      <div
        style={{
          marginTop: 26,
          padding: "10px 24px",
          borderRadius: 14,
          backgroundColor: "rgba(255, 51, 102, 0.12)",
          border: "1px solid rgba(255, 51, 102, 0.35)",
          color: "#FF809B",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 1,
          opacity: entrance,
        }}
      >
        Answer is valid, but leaves out OOP integration &amp; Wrapper architecture
      </div>
    </div>
  );
};
