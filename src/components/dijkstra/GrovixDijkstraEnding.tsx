import React from "react";
import { useCurrentFrame, spring, useVideoConfig, Img, staticFile } from "remotion";

export const GrovixDijkstraEnding: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const textSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const buttonSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const pulse = 0.88 + 0.12 * Math.sin(frame / 8);
  const ringScale = 1.0 + 0.18 * Math.sin(frame / 12);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        zIndex: 80,
      }}
    >
      {/* Background radial gradient glow */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, rgba(198, 243, 107, 0.08) 50%, transparent 70%)",
          filter: "blur(50px)",
          transform: `scale(${ringScale})`,
        }}
      />

      {/* 1. Official Grovix Logo Emblem */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          marginBottom: 36,
          position: "relative",
          width: 170,
          height: 170,
          borderRadius: "50%",
          boxShadow: "0 0 50px rgba(0, 229, 255, 0.35), 0 0 40px rgba(245, 158, 66, 0.3)",
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("brand/grovix-logo.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* 2. Brand & Topic Typography */}
      <div
        style={{
          transform: `scale(${Math.max(0, textSpring)})`,
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 4,
            color: "#00E5FF",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          GROVIX INFOTECH PRESENTS
        </div>

        <h1
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 2,
            margin: 0,
            textShadow: "0 0 35px rgba(0, 229, 255, 0.6)",
          }}
        >
          DIJKSTRA&apos;S ALGORITHM
        </h1>

        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: "#C6F36B",
            marginTop: 14,
            letterSpacing: 1.5,
            textShadow: "0 0 20px rgba(198, 243, 107, 0.5)",
          }}
        >
          Shortest Path. Smarter Decisions.
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: 20,
            fontWeight: 700,
            color: "rgba(255, 255, 255, 0.75)",
            letterSpacing: 2,
          }}
        >
          Grow with Grovix.
        </div>
      </div>

      {/* 3. High-Contrast Neon Follow CTA Button */}
      <div
        style={{
          transform: `scale(${Math.max(0, buttonSpring)})`,
          marginTop: 48,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #00E5FF, #C6F36B)",
            padding: "20px 48px",
            borderRadius: 50,
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: `0 15px 45px rgba(0, 229, 255, 0.45), 0 0 30px rgba(198, 243, 107, ${0.4 * pulse})`,
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: "#020817",
              fontWeight: 900,
            }}
          >
            +
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#020817",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            FOLLOW @GROVIX.TECH
          </span>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 14,
            fontWeight: 700,
            color: "rgba(255, 255, 255, 0.6)",
            letterSpacing: 1,
          }}
        >
          SAVE THIS REEL FOR INTERVIEWS
        </div>
      </div>
    </div>
  );
};
