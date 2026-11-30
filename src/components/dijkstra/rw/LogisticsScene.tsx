import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const LogisticsScene: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const sceneScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 8);

  // Freight Truck Transit Progress:
  // Waypoints: Hub North (200, 1360) -> Central Hub (460, 1120) -> Cargo Port (780, 880)
  const truckT = interpolate(frame % 280, [0, 120, 260], [0, 0.5, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let truckX = 200;
  let truckY = 1360;
  let truckAngle = -42;

  if (truckT < 0.5) {
    const t = truckT / 0.5;
    truckX = 200 + (460 - 200) * t;
    truckY = 1360 + (1120 - 1360) * t;
    truckAngle = -42;
  } else {
    const t = (truckT - 0.5) / 0.5;
    truckX = 460 + (780 - 460) * t;
    truckY = 1120 + (880 - 1120) * t;
    truckAngle = -36;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        transform: `scale(${sceneScale})`,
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
            REAL-WORLD APPLICATION · 04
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
            LOGISTICS &amp; TRANSPORTATION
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

      {/* 2. Logistics Distribution Hub Map */}
      <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Longer Highway Corridors (Alternative options) */}
        <path
          d="M 200,1360 Q 140,1050 480,900 T 780,880"
          fill="none"
          stroke="#FFAA44"
          strokeWidth={6}
          strokeDasharray="8 6"
          opacity={0.35}
        />
        <path
          d="M 460,1120 Q 720,1350 860,1180 T 780,880"
          fill="none"
          stroke="#00E5FF"
          strokeWidth={6}
          strokeDasharray="8 6"
          opacity={0.35}
        />

        {/* Selected Lowest-Cost Freight Corridor */}
        <path
          d="M 200,1360 L 460,1120 L 780,880"
          fill="none"
          stroke="#06142a"
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 200,1360 L 460,1120 L 780,880"
          fill="none"
          stroke="#C6F36B"
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 16px #C6F36B)" }}
        />

        {/* Major Logistics Hubs */}
        {[
          { x: 200, y: 1360, name: "CENTRAL DISTRIBUTION HUB", role: "ORIGIN", color: "#00E5FF" },
          { x: 460, y: 1120, name: "REGIONAL SORTING CENTER", role: "CROSS-DOCK", color: "#00E5FF" },
          { x: 780, y: 880, name: "INTERNATIONAL CARGO TERMINAL", role: "DESTINATION", color: "#C6F36B" },
          { x: 300, y: 920, name: "SECONDARY DEPOT B", role: "LOCAL", color: "rgba(0, 229, 255, 0.4)" },
          { x: 740, y: 1220, name: "AIRPORT FREIGHT BAY", role: "AIR CARGO", color: "rgba(0, 229, 255, 0.4)" },
        ].map((hub, i) => (
          <g key={i} transform={`translate(${hub.x}, ${hub.y})`}>
            {/* Ground Ring */}
            <circle
              cx={0}
              cy={0}
              r={26}
              fill="rgba(4, 10, 24, 0.9)"
              stroke={hub.color}
              strokeWidth={2}
              style={{ filter: `drop-shadow(0 0 12px ${hub.color})` }}
            />
            <circle cx={0} cy={0} r={36 * pulse} fill="none" stroke={hub.color} strokeWidth={1} opacity={0.5} />

            {/* Hub Icon */}
            <text x={0} y={6} fill="#FFFFFF" fontSize={16} textAnchor="middle">
              🏭
            </text>

            {/* Hub Label */}
            <text
              x={0}
              y={44}
              fill="#FFFFFF"
              fontSize={12}
              fontWeight={900}
              letterSpacing={1}
              textAnchor="middle"
            >
              {hub.name}
            </text>
            <text
              x={0}
              y={58}
              fill={hub.color}
              fontSize={10}
              fontWeight={800}
              letterSpacing={1.2}
              textAnchor="middle"
            >
              {hub.role}
            </text>
          </g>
        ))}

        {/* 3D Animated Freight Semi-Truck */}
        <g transform={`translate(${truckX}, ${truckY}) rotate(${truckAngle})`}>
          {/* Trailer Body */}
          <rect
            x={-36}
            y={-14}
            width={48}
            height={28}
            rx={4}
            fill="#061633"
            stroke="#C6F36B"
            strokeWidth={1.5}
            style={{ filter: "drop-shadow(0 0 14px #C6F36B)" }}
          />
          <text x={-12} y={5} fill="#C6F36B" fontSize={10} fontWeight={900} textAnchor="middle">
            GROVIX
          </text>
          {/* Truck Cab */}
          <rect x={14} y={-12} width={18} height={24} rx={3} fill="#C6F36B" />
          {/* Windshield */}
          <rect x={22} y={-9} width={6} height={18} rx={2} fill="#020815" />
          {/* Headlight Beams */}
          <polygon points="32,-6 100,-22 100,22 32,6" fill="rgba(198, 243, 107, 0.35)" />
        </g>
      </svg>

      {/* 3. Transportation Cost Minimization Explainer Box */}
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
          border: "1.5px solid #00E5FF",
          boxShadow: "0 16px 45px rgba(0,0,0,0.85), 0 0 25px rgba(0, 229, 255, 0.25)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#00E5FF", letterSpacing: 2 }}>
              SUPPLY CHAIN MULTI-STOP DISPATCHING
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 2 }}>
              Fuel &amp; Travel Cost Minimization
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
              Freight fleets, airline flight networks and regional delivery companies use shortest-path algorithms to optimize multi-hub routes, saving millions in operating expenditures.
            </div>
          </div>

          <div
            style={{
              background: "rgba(0, 229, 255, 0.15)",
              border: "1px solid #00E5FF",
              borderRadius: 14,
              padding: "12px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 900, color: "#C6F36B" }}>
              $ Millions
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#FFFFFF" }}>
              ANNUAL SAVINGS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

