import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const WarehouseRoboticsScene: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const sceneScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 8);

  // Robot navigation progress along warehouse grid waypoints:
  // Waypoints: (220, 1380) -> (220, 1100) -> (540, 1100) -> (540, 840) -> (820, 840)
  const navT = interpolate(frame % 320, [0, 80, 160, 240, 310], [0, 0.25, 0.5, 0.75, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let botX = 220;
  let botY = 1380;
  let botAngle = 0;

  if (navT < 0.25) {
    const t = navT / 0.25;
    botX = 220;
    botY = 1380 + (1100 - 1380) * t;
    botAngle = -90; // Facing up
  } else if (navT < 0.5) {
    const t = (navT - 0.25) / 0.25;
    botX = 220 + (540 - 220) * t;
    botY = 1100;
    botAngle = 0; // Facing right
  } else if (navT < 0.75) {
    const t = (navT - 0.5) / 0.25;
    botX = 540;
    botY = 1100 + (840 - 1100) * t;
    botAngle = -90; // Facing up
  } else {
    const t = (navT - 0.75) / 0.25;
    botX = 540 + (820 - 540) * t;
    botY = 840;
    botAngle = 0; // Facing right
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
            REAL-WORLD APPLICATION · 03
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
            ROBOTICS &amp; AUTONOMOUS SYSTEMS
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
          PATH PLANNING
        </div>
      </div>

      {/* 2. Warehouse 3D Floor Grid & Storage Racks */}
      <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Warehouse Storage Shelving Racks (Isometric metal frames) */}
        {[
          { x: 120, y: 1200, label: "ZONE A-1" },
          { x: 380, y: 1200, label: "ZONE A-2" },
          { x: 640, y: 1200, label: "ZONE A-3" },
          { x: 120, y: 940, label: "ZONE B-1" },
          { x: 380, y: 940, label: "ZONE B-2" },
          { x: 640, y: 940, label: "ZONE B-3 (TARGET)" },
          { x: 120, y: 680, label: "ZONE C-1" },
          { x: 380, y: 680, label: "ZONE C-2" },
          { x: 640, y: 680, label: "ZONE C-3" },
        ].map((rack, i) => (
          <g key={i}>
            {/* Rack Footprint */}
            <rect
              x={rack.x}
              y={rack.y}
              width={160}
              height={80}
              rx={8}
              fill="#061225"
              stroke="rgba(0, 229, 255, 0.4)"
              strokeWidth={1.5}
            />
            {/* Shelf Shelves / Storage Bins */}
            <line
              x1={rack.x + 10}
              y1={rack.y + 40}
              x2={rack.x + 150}
              y2={rack.y + 40}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={1}
            />
            <text
              x={rack.x + 80}
              y={rack.y + 26}
              fill="#FFFFFF"
              fontSize={11}
              fontWeight={800}
              textAnchor="middle"
              letterSpacing={1}
            >
              {rack.label}
            </text>
            <text
              x={rack.x + 80}
              y={rack.y + 62}
              fill="#00E5FF"
              fontSize={10}
              fontWeight={700}
              textAnchor="middle"
            >
              PARCEL RACK #{i + 101}
            </text>
          </g>
        ))}

        {/* Alternative Blocked / Congested Corridor (Orange dashed) */}
        <path
          d="M 220,1380 L 220,1100 L 220,840 L 540,840"
          fill="none"
          stroke="#FF5577"
          strokeWidth={4}
          strokeDasharray="6 6"
          opacity={0.35}
        />

        {/* Planned Collision-Free Shortest Path (Electric Lime) */}
        <path
          d="M 220,1380 L 220,1100 L 540,1100 L 540,840 L 820,840"
          fill="none"
          stroke="#C6F36B"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 16px #C6F36B)" }}
        />

        {/* Target Destination Marker (Zone B-3) */}
        <g transform="translate(820, 840)">
          <circle cx={0} cy={0} r={14} fill="#C6F36B" />
          <circle cx={0} cy={0} r={28 * pulse} fill="none" stroke="#C6F36B" strokeWidth={2} />
          <text x={0} y={-36} fill="#C6F36B" fontSize={13} fontWeight={900} textAnchor="middle">
            PICKUP DESTINATION
          </text>
        </g>

        {/* Autonomous Mobile Robot (AMR / AGV) */}
        <g transform={`translate(${botX}, ${botY}) rotate(${botAngle})`}>
          {/* Lidar 360° Safety Ring */}
          <circle
            cx={0}
            cy={0}
            r={32 * pulse}
            fill="rgba(0, 229, 255, 0.12)"
            stroke="#00E5FF"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />

          {/* Robot Chassis */}
          <rect
            x={-22}
            y={-18}
            width={44}
            height={36}
            rx={8}
            fill="#050e20"
            stroke="#C6F36B"
            strokeWidth={2}
            style={{ filter: "drop-shadow(0 0 12px #C6F36B)" }}
          />

          {/* Top Rotating Lidar Sensor Turret */}
          <circle cx={0} cy={0} r={7} fill="#C6F36B" />
          <line x1={0} y1={0} x2={16} y2={0} stroke="#FFFFFF" strokeWidth={2} />

          {/* AMR Identifier */}
          <text
            x={0}
            y={28}
            fill="#FFFFFF"
            fontSize={9}
            fontWeight={900}
            textAnchor="middle"
            letterSpacing={0.8}
          >
            AMR-04
          </text>
        </g>
      </svg>

      {/* 3. Robotics Path Planning Explainer Box */}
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
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#C6F36B", letterSpacing: 2 }}>
              GRID-BASED COLLISION-FREE NAVIGATION
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 2 }}>
              Dynamic Warehouse Space Search
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
              AMRs discretize warehouse floor maps into node-edge grids, employing shortest-path optimization to dodge dynamic obstacles and minimize cycle times.
            </div>
          </div>

          <div
            style={{
              background: "rgba(198, 243, 107, 0.15)",
              border: "1px solid #C6F36B",
              borderRadius: 14,
              padding: "12px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 900, color: "#C6F36B" }}>
              100%
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#FFFFFF" }}>
              COLLISION FREE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

