import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

export const ComputerNetworksScene: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const sceneScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const pulse = 0.85 + 0.15 * Math.sin(frame / 7);

  // Router Nodes in 3D Topology
  const ROUTERS = [
    { id: "R1", name: "GATEWAY ROUTER", x: 220, y: 1350, isSource: true },
    { id: "R2", name: "EDGE ROUTER 01", x: 440, y: 1100, cost: "10 Gbps (Cost: 1)" },
    { id: "R3", name: "CORE ROUTER A", x: 280, y: 880, cost: "1 Gbps (Cost: 10)" },
    { id: "R4", name: "CORE ROUTER B", x: 680, y: 1000, cost: "10 Gbps (Cost: 1)" },
    { id: "R5", name: "TRANSIT NODE", x: 520, y: 760, cost: "40 Gbps (Cost: 1)" },
    { id: "R6", name: "TARGET SERVER CLUSTER", x: 840, y: 680, isTarget: true },
  ];

  // Fiber Optic Edges: [from, to, cost, isOptimal]
  const FIBERS = [
    { from: 0, to: 1, cost: "Cost: 1", isOptimal: true },
    { from: 0, to: 2, cost: "Cost: 10", isOptimal: false },
    { from: 1, to: 3, cost: "Cost: 1", isOptimal: true },
    { from: 2, to: 4, cost: "Cost: 5", isOptimal: false },
    { from: 3, to: 4, cost: "Cost: 1", isOptimal: true },
    { from: 3, to: 5, cost: "Cost: 8", isOptimal: false },
    { from: 4, to: 5, cost: "Cost: 1", isOptimal: true },
  ];

  // Animated Data Packets
  const packetT = ((frame * 3.5) % 100) / 100;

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
            REAL-WORLD APPLICATION · 02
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
            COMPUTER NETWORKS
          </h2>
        </div>

        <div
          style={{
            background: "rgba(198, 243, 107, 0.12)",
            border: "1px solid rgba(198, 243, 107, 0.45)",
            borderRadius: 12,
            padding: "8px 18px",
            color: "#C6F36B",
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          OSPF – SHORTEST PATH FIRST
        </div>
      </div>

      {/* 2. Fiber Optic Laser Mesh & Enterprise Routers */}
      <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Draw Fiber Lines */}
        {FIBERS.map((f, i) => {
          const p1 = ROUTERS[f.from];
          const p2 = ROUTERS[f.to];
          const color = f.isOptimal ? "#C6F36B" : "rgba(0, 229, 255, 0.35)";
          const strokeW = f.isOptimal ? 6 : 2;

          // Packet coordinate along optimal paths
          const pktX = p1.x + (p2.x - p1.x) * packetT;
          const pktY = p1.y + (p2.y - p1.y) * packetT;

          return (
            <g key={i}>
              {/* Outer Glow for optimal */}
              {f.isOptimal && (
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={color}
                  strokeWidth={14}
                  strokeLinecap="round"
                  opacity={0.3}
                  style={{ filter: "drop-shadow(0 0 16px #C6F36B)" }}
                />
              )}

              {/* Main Fiber Cable */}
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={color}
                strokeWidth={strokeW}
                strokeDasharray={f.isOptimal ? "none" : "6 6"}
                strokeLinecap="round"
              />

              {/* Data Packet Stream on Optimal Lines */}
              {f.isOptimal && (
                <circle
                  cx={pktX}
                  cy={pktY}
                  r={5}
                  fill="#FFFFFF"
                  style={{ filter: "drop-shadow(0 0 8px #C6F36B)" }}
                />
              )}

              {/* Edge Cost Tag */}
              <g transform={`translate(${(p1.x + p2.x) / 2}, ${(p1.y + p2.y) / 2 - 14})`}>
                <rect
                  x={-35}
                  y={-12}
                  width={70}
                  height={24}
                  rx={6}
                  fill="#060e22"
                  stroke={color}
                  strokeWidth={1}
                />
                <text
                  x={0}
                  y={4}
                  fill={f.isOptimal ? "#C6F36B" : "#A0C0E8"}
                  fontSize={11}
                  fontWeight={800}
                  textAnchor="middle"
                >
                  {f.cost}
                </text>
              </g>
            </g>
          );
        })}

        {/* Draw 3D Router Devices */}
        {ROUTERS.map((r, i) => {
          const isTarget = r.isTarget;
          const isSource = r.isSource;
          const nodeColor = isTarget ? "#C6F36B" : isSource ? "#00E5FF" : "#00E5FF";

          return (
            <g key={i} transform={`translate(${r.x}, ${r.y})`}>
              {/* Floor Placement Rings */}
              <ellipse
                cx={0}
                cy={15}
                rx={40}
                ry={20}
                fill="none"
                stroke={nodeColor}
                strokeWidth={1.5}
                opacity={0.5 * pulse}
              />

              {/* Router Hexagonal Chassis */}
              <polygon
                points="-32,-16 0,-32 32,-16 32,16 0,32 -32,16"
                fill="#08142a"
                stroke={nodeColor}
                strokeWidth={2}
                style={{ filter: `drop-shadow(0 0 16px ${nodeColor}66)` }}
              />

              {/* Router Ports / Activity LEDs */}
              <circle cx={-12} cy={-4} r={3} fill="#00FF88" />
              <circle cx={0} cy={-4} r={3} fill="#00E5FF" />
              <circle cx={12} cy={-4} r={3} fill="#FFCC00" />

              {/* Router Label ID */}
              <text
                x={0}
                y={10}
                fill="#FFFFFF"
                fontSize={13}
                fontWeight={900}
                textAnchor="middle"
              >
                {r.id}
              </text>

              {/* Sub-label */}
              <text
                x={0}
                y={46}
                fill={nodeColor}
                fontSize={12}
                fontWeight={800}
                letterSpacing={1.2}
                textAnchor="middle"
              >
                {r.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* 3. OSPF Protocol Technical Explainer Box */}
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
              LINK STATE ROUTING · OSPF RFC 2328
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 2 }}>
              Dijkstra Calculates Lowest-Cost Path Tree
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
              Routers dynamically flood Link State Advertisements (LSAs) and run Dijkstra’s algorithm locally to ensure zero-loop packet routing.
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
              0.8 ms
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#FFFFFF" }}>
              ULTRA-LOW LATENCY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

