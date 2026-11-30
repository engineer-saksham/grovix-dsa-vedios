import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

export type RelaxationStepData = {
  title: string;
  fromNode: string;
  fromDist: number;
  toNode: string;
  toOldDist: number | string;
  edgeWeight: number;
  newDist: number;
  isUpdated: boolean;
  statusText: string;
};

export type RelaxationCard3DProps = {
  step: RelaxationStepData;
  visible?: boolean;
};

export const RelaxationCard3D: React.FC<RelaxationCard3DProps> = ({
  step,
  visible = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const cardScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 8);

  const accentColor = step.isUpdated ? "#C6F36B" : "#00E5FF";

  return (
    <div
      style={{
        position: "absolute",
        top: 360,
        left: "50%",
        transform: `translateX(-50%) scale(${cardScale})`,
        width: 880,
        background: "rgba(6, 14, 34, 0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: 24,
        border: `1.8px solid ${accentColor}`,
        boxShadow: `0 24px 60px rgba(0, 0, 0, 0.75), 0 0 35px ${accentColor}33`,
        padding: "26px 32px",
        color: "#ffffff",
        zIndex: 50,
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Top Header Tag */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          paddingBottom: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 900,
              letterSpacing: 2.2,
              color: accentColor,
              textTransform: "uppercase",
            }}
          >
            {step.title}
          </span>
        </div>

        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 1.5,
            color: "rgba(255, 255, 255, 0.5)",
            background: "rgba(255, 255, 255, 0.06)",
            padding: "4px 12px",
            borderRadius: 8,
          }}
        >
          RELAXATION STEP
        </div>
      </div>

      {/* Main Formula Comparison Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 0.3fr 1fr",
          alignItems: "center",
          gap: 16,
          background: "rgba(3, 8, 20, 0.65)",
          borderRadius: 16,
          padding: "16px 20px",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Candidate Path Calculation */}
        <div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255, 255, 255, 0.55)",
              fontWeight: 700,
              marginBottom: 4,
              letterSpacing: 1,
            }}
          >
            CANDIDATE ROUTE (Via {step.fromNode})
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              fontFamily: "'Segoe UI', Roboto, monospace",
              color: "#ffffff",
              display: "flex",
              alignItems: "baseline",
              gap: 6,
            }}
          >
            <span>dist[{step.fromNode}] ({step.fromDist})</span>
            <span style={{ color: accentColor }}>+</span>
            <span>road ({step.edgeWeight})</span>
            <span style={{ color: accentColor }}>=</span>
            <span
              style={{
                color: accentColor,
                fontSize: 28,
                textShadow: `0 0 12px ${accentColor}`,
              }}
            >
              {step.newDist} min
            </span>
          </div>
        </div>

        {/* Comparison Sign */}
        <div
          style={{
            textAlign: "center",
            fontSize: 28,
            fontWeight: 900,
            color: step.isUpdated ? "#C6F36B" : "#FFAA70",
          }}
        >
          &lt;
        </div>

        {/* Existing / Previous Distance */}
        <div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255, 255, 255, 0.55)",
              fontWeight: 700,
              marginBottom: 4,
              letterSpacing: 1,
            }}
          >
            CURRENT DIST[{step.toNode}]
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              fontFamily: "'Segoe UI', Roboto, monospace",
              color: step.isUpdated ? "#FF5577" : "#00E5FF",
            }}
          >
            {step.toOldDist === "∞" ? "∞ (Infinity)" : `${step.toOldDist}`}
          </div>
        </div>
      </div>

      {/* Decision / Update Banner */}
      <div
        style={{
          marginTop: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: step.isUpdated
            ? "rgba(198, 243, 107, 0.12)"
            : "rgba(0, 229, 255, 0.08)",
          borderRadius: 14,
          padding: "12px 20px",
          border: `1px solid ${
            step.isUpdated
              ? "rgba(198, 243, 107, 0.45)"
              : "rgba(0, 229, 255, 0.25)"
          }`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18 }}>
            {step.isUpdated ? "⚡" : "ℹ️"}
          </span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: step.isUpdated ? "#C6F36B" : "#00E5FF",
              letterSpacing: 0.5,
            }}
          >
            {step.statusText}
          </span>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 900,
            color: "#050d20",
            backgroundColor: accentColor,
            padding: "5px 14px",
            borderRadius: 8,
            boxShadow: `0 0 12px ${accentColor}`,
            opacity: pulse,
          }}
        >
          {step.isUpdated ? `UPDATE ${step.toNode} = ${step.newDist}m` : "NO CHANGE"}
        </div>
      </div>
    </div>
  );
};

