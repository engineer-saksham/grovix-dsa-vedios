import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const NavigationScene: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const sceneProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 8);

  // Delivery Vehicle Animation along route coordinates
  // Path waypoints: (180, 1400) -> (420, 1150) -> (680, 1050) -> (850, 780)
  const carProgress = interpolate(frame % 300, [0, 90, 180, 280], [0, 0.33, 0.66, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Calculate car (x, y) along waypoints
  let carX = 180;
  let carY = 1400;
  let carAngle = -45;

  if (carProgress < 0.33) {
    const t = carProgress / 0.33;
    carX = 180 + (420 - 180) * t;
    carY = 1400 + (1150 - 1400) * t;
    carAngle = -46;
  } else if (carProgress < 0.66) {
    const t = (carProgress - 0.33) / 0.33;
    carX = 420 + (680 - 420) * t;
    carY = 1150 + (1050 - 1150) * t;
    carAngle = -21;
  } else {
    const t = (carProgress - 0.66) / 0.34;
    carX = 680 + (850 - 680) * t;
    carY = 1050 + (780 - 1050) * t;
    carAngle = -58;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        overflow: "hidden",
        transform: `scale(${sceneProgress})`,
        transformOrigin: "center center",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        zIndex: 40,
      }}
    >
      {/* 1. Header Category Card */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 48,
          right: 48,
          background: "rgba(5, 12, 28, 0.94)",
          backdropFilter: "blur(20px)",
          borderRadius: 22,
          padding: "20px 28px",
          border: "1.5px solid #00E5FF",
          boxShadow: "0 16px 45px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 229, 255, 0.3)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#C6F36B",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            REAL-WORLD APPLICATION · 01
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 32,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 1,
            }}
          >
            NAVIGATION SYSTEMS
          </h2>
        </div>

        <div
          style={{
            background: "rgba(0, 229, 255, 0.12)",
            border: "1px solid rgba(0, 229, 255, 0.4)",
            borderRadius: 12,
            padding: "8px 18px",
            color: "#00E5FF",
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          EFFICIENT ROUTE PLANNING
        </div>
      </div>

      {/* 2. 3D City Roads and Intersection Network */}
      <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Secondary Congested / Sub-optimal Routes (Orange / Faint Cyan) */}
        <path
          d="M 180,1400 Q 150,1100 480,950 T 850,780"
          fill="none"
          stroke="#FFAA44"
          strokeWidth={8}
          strokeDasharray="10 8"
          opacity={0.35}
        />
        <path
          d="M 180,1400 C 350,1500 650,1350 680,1050"
          fill="none"
          stroke="#00E5FF"
          strokeWidth={8}
          strokeDasharray="8 6"
          opacity={0.35}
        />

        {/* Selected Optimal Shortest Route (Thick Glowing Electric Lime) */}
        <path
          d="M 180,1400 L 420,1150 L 680,1050 L 850,780"
          fill="none"
          stroke="#081832"
          strokeWidth={22}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 180,1400 L 420,1150 L 680,1050 L 850,780"
          fill="none"
          stroke="#C6F36B"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 16px #C6F36B)" }}
        />

        {/* City Skyscrapers (Isometric Blocks) */}
        {[
          { x: 300, y: 1320, w: 90, h: 140 },
          { x: 520, y: 1240, w: 100, h: 200 },
          { x: 360, y: 1000, w: 80, h: 160 },
          { x: 740, y: 1160, w: 110, h: 180 },
          { x: 580, y: 920, w: 90, h: 220 },
          { x: 780, y: 900, w: 120, h: 250 },
        ].map((b, i) => (
          <g key={i}>
            {/* Base shadow */}
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.w * 0.5}
              fill="rgba(0,0,0,0.5)"
            />
            {/* Front Wall */}
            <rect
              x={b.x}
              y={b.y - b.h}
              width={b.w}
              height={b.h}
              fill="#061226"
              stroke="#00E5FF"
              strokeWidth={1}
              opacity={0.85}
            />
            {/* Window rows */}
            {[...Array(5)].map((_, r) => (
              <line
                key={r}
                x1={b.x + 8}
                y1={b.y - b.h + 20 + r * 22}
                x2={b.x + b.w - 8}
                y2={b.y - b.h + 20 + r * 22}
                stroke="#00E5FF"
                strokeWidth={1}
                strokeDasharray="4 4"
                opacity={0.5}
              />
            ))}
          </g>
        ))}

        {/* Intersection Waypoint Beacons */}
        {[
          { x: 180, y: 1400, label: "DEPOT A", isStart: true },
          { x: 420, y: 1150, label: "CROSSWAY 1" },
          { x: 680, y: 1050, label: "JUNCTION 4" },
          { x: 850, y: 780, label: "DELIVERY DESTINATION", isDest: true },
        ].map((pt, i) => (
          <g key={i}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={12}
              fill={pt.isDest ? "#C6F36B" : "#00E5FF"}
              style={{ filter: `drop-shadow(0 0 14px ${pt.isDest ? "#C6F36B" : "#00E5FF"})` }}
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r={24 * pulse}
              fill="none"
              stroke={pt.isDest ? "#C6F36B" : "#00E5FF"}
              strokeWidth={1.5}
              opacity={0.6}
            />
            <text
              x={pt.x}
              y={pt.y + 36}
              fill="#FFFFFF"
              fontSize={12}
              fontWeight={900}
              letterSpacing={1.2}
              textAnchor="middle"
            >
              {pt.label}
            </text>
          </g>
        ))}

        {/* 3D Animated Delivery Van Traveling along Path */}
        <g transform={`translate(${carX}, ${carY}) rotate(${carAngle})`}>
          {/* Headlight Beams */}
          <polygon
            points="24,-8 110,-28 110,28 24,8"
            fill="url(#headlightGrad)"
            opacity={0.45}
          />
          {/* Van Body */}
          <rect
            x={-24}
            y={-14}
            width={48}
            height={28}
            rx={6}
            fill="#C6F36B"
            stroke="#FFFFFF"
            strokeWidth={1.5}
            style={{ filter: "drop-shadow(0 0 15px #C6F36B)" }}
          />
          {/* Windshield */}
          <rect x={6} y={-10} width={10} height={20} rx={2} fill="#051226" />
          {/* Roof Beacon */}
          <circle cx={-6} cy={0} r={4} fill="#00E5FF" />
        </g>

        <defs>
          <linearGradient id="headlightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C6F36B" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* 3. Real-Time Telemetry Route Banner */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 48,
          right: 48,
          background: "rgba(4, 10, 24, 0.94)",
          backdropFilter: "blur(20px)",
          borderRadius: 20,
          padding: "20px 28px",
          border: "1.5px solid #C6F36B",
          boxShadow: "0 16px 45px rgba(0,0,0,0.85), 0 0 25px rgba(198, 243, 107, 0.25)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#C6F36B", letterSpacing: 2 }}>
            MINIMUM COST ROUTE COMPUTED
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 2 }}>
            DEPOT A ➔ JUNCTION ➔ DESTINATION
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
            Evaluates live road distance, speed limits and traffic delay metrics.
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#C6F36B" }}>
            -35% TIME
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#00E5FF" }}>
            Optimal Efficiency
          </div>
        </div>
      </div>
    </div>
  );
};

