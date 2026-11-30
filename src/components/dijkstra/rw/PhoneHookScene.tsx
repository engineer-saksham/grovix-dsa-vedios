import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const PhoneHookScene: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const phoneIntro = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Camera dive: zooms in smoothly towards the screen
  const cameraZoom = interpolate(frame, [0, 180, 360, 480], [1.0, 1.05, 1.35, 2.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraFade = interpolate(frame, [420, 480], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 10);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: cameraFade,
        transform: `scale(${cameraZoom})`,
        transformOrigin: "540px 920px",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        zIndex: 50,
      }}
    >
      {/* Cinematic On-Screen Title */}
      <div
        style={{
          position: "absolute",
          top: 130,
          textAlign: "center",
          opacity: interpolate(frame, [0, 40, 320, 380], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: 4,
            color: "#00E5FF",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          GROVIX INFOTECH PRESENTS
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: 2,
            color: "#FFFFFF",
            textShadow: "0 0 35px rgba(0, 229, 255, 0.5)",
          }}
        >
          DIJKSTRA&apos;S ALGORITHM
        </h1>
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#C6F36B",
            marginTop: 6,
            textTransform: "uppercase",
            textShadow: "0 0 20px rgba(198, 243, 107, 0.4)",
          }}
        >
          REAL-WORLD APPLICATIONS
        </div>
      </div>

      {/* 3D Perspective Smartphone Chassis */}
      <div
        style={{
          transform: `scale(${phoneIntro}) perspective(1000px) rotateX(12deg) rotateY(-4deg)`,
          width: 520,
          height: 980,
          backgroundColor: "#060a14",
          borderRadius: 54,
          border: "4px solid #1a3258",
          boxShadow: `0 40px 100px rgba(0, 0, 0, 0.9), 0 0 60px rgba(0, 229, 255, 0.25)`,
          padding: 16,
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic Notch / Island */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: "50%",
            transform: "translateX(-50%)",
            width: 140,
            height: 30,
            backgroundColor: "#000000",
            borderRadius: 20,
            zIndex: 30,
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        />

        {/* AMOLED Screen Content */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#030814",
            borderRadius: 40,
            overflow: "hidden",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Top Status Bar */}
          <div
            style={{
              padding: "16px 28px 8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 13,
              fontWeight: 800,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <span>14:30</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span>5G</span>
              <span>⚡ 98%</span>
            </div>
          </div>

          {/* Navigation Search Bar */}
          <div
            style={{
              margin: "12px 18px",
              background: "rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
              borderRadius: 16,
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              border: "1px solid rgba(0, 229, 255, 0.3)",
            }}
          >
            <span style={{ fontSize: 18 }}>📍</span>
            <div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", fontWeight: 700 }}>
                DESTINATION
              </div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>
                Central Logistics Hub
              </div>
            </div>
          </div>

          {/* Interactive Vector Map Grid */}
          <div
            style={{
              flex: 1,
              position: "relative",
              backgroundImage: `
                radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.1) 0%, transparent 80%),
                linear-gradient(to right, rgba(0, 229, 255, 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 229, 255, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: "100% 100%, 30px 30px, 30px 30px",
            }}
          >
            {/* SVG Roads & Multiple Alternative Routes */}
            <svg width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }}>
              {/* Route C: 22 min (Orange Bypass) */}
              <path
                d="M 80,480 Q 50,260 240,160 T 410,90"
                fill="none"
                stroke="#FFAA44"
                strokeWidth={5}
                strokeDasharray="6 4"
                opacity={0.6}
              />

              {/* Route B: 18 min (Cyan Highway) */}
              <path
                d="M 80,480 C 180,440 180,240 320,180 T 410,90"
                fill="none"
                stroke="#00E5FF"
                strokeWidth={5}
                opacity={0.65}
              />

              {/* Route A: 14 min (Selected Shortest Path - Electric Lime) */}
              <path
                d="M 80,480 C 140,380 260,340 280,220 T 410,90"
                fill="none"
                stroke="#C6F36B"
                strokeWidth={8}
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 10px #C6F36B)" }}
              />

              {/* Start Point Pin */}
              <circle cx={80} cy={480} r={9} fill="#00E5FF" />
              <circle cx={80} cy={480} r={18} fill="none" stroke="#00E5FF" strokeWidth={1.5} opacity={pulse} />

              {/* Destination Point Pin */}
              <circle cx={410} cy={90} r={11} fill="#C6F36B" style={{ filter: "drop-shadow(0 0 12px #C6F36B)" }} />
              <circle cx={410} cy={90} r={22} fill="none" stroke="#C6F36B" strokeWidth={2} opacity={pulse} />
            </svg>

            {/* Floating Route Cards */}
            {/* Shortest Route Badge */}
            <div
              style={{
                position: "absolute",
                top: 200,
                left: 170,
                background: "rgba(5, 14, 30, 0.95)",
                border: "2px solid #C6F36B",
                borderRadius: 12,
                padding: "8px 14px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.8), 0 0 15px rgba(198, 243, 107, 0.4)",
              }}
            >
              <div style={{ fontSize: 10, color: "#C6F36B", fontWeight: 800, letterSpacing: 1 }}>
                FASTEST ROUTE
              </div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#FFFFFF" }}>
                14 min <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>· 11 km</span>
              </div>
            </div>

            {/* Alternative Route 2 */}
            <div
              style={{
                position: "absolute",
                top: 320,
                right: 30,
                background: "rgba(5, 14, 30, 0.8)",
                border: "1px solid rgba(0, 229, 255, 0.4)",
                borderRadius: 10,
                padding: "6px 10px",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.8)" }}>
                18 min · 14 km
              </div>
            </div>
          </div>

          {/* Start Route Button Bottom Drawer */}
          <div
            style={{
              padding: "16px 20px 24px",
              background: "rgba(4, 10, 26, 0.95)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                background: "linear-gradient(135deg, #00E5FF, #C6F36B)",
                borderRadius: 14,
                padding: "14px",
                textAlign: "center",
                color: "#020714",
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 8px 25px rgba(0, 229, 255, 0.4)",
              }}
            >
              START NAVIGATION
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

