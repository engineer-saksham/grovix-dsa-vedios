import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";

export const RealWorldHUD: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const app1Progress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const app2Progress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const app3Progress = spring({
    frame: frame - 40,
    fps,
    config: { damping: 14, stiffness: 100 },
  });



  return (
    <div
      style={{
        position: "absolute",
        top: 280,
        left: 48,
        right: 48,
        display: "flex",
        flexDirection: "column",
        gap: 26,
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        zIndex: 60,
      }}
    >
      {/* Header Banner */}
      <div
        style={{
          transform: `scale(${titleProgress})`,
          background: "rgba(5, 12, 28, 0.94)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: 20,
          padding: "20px 28px",
          border: "1.5px solid #00E5FF",
          boxShadow: "0 16px 40px rgba(0,0,0,0.8), 0 0 25px rgba(0,229,255,0.25)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#C6F36B",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          WHERE IS DIJKSTRA&apos;S ALGORITHM USED?
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 1,
            textShadow: "0 0 20px rgba(0, 229, 255, 0.4)",
          }}
        >
          REAL-WORLD APPLICATIONS
        </div>
      </div>

      {/* Application 1: GPS Navigation */}
      <div
        style={{
          transform: `scale(${Math.max(0, app1Progress)})`,
          background: "rgba(6, 14, 34, 0.92)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderRadius: 22,
          padding: "24px 30px",
          border: "1.5px solid rgba(0, 229, 255, 0.4)",
          boxShadow: "0 14px 35px rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "linear-gradient(135deg, #0055ff33, #00e5ff33)",
            border: "2px solid #00E5FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            boxShadow: "0 0 20px rgba(0, 229, 255, 0.3)",
          }}
        >
          📍
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#00E5FF",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            NAVIGATION SYSTEMS
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#FFFFFF",
              marginBottom: 6,
            }}
          >
            Google Maps &amp; Waze
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.75)",
              lineHeight: 1.4,
            }}
          >
            Calculates live turn-by-turn fastest routes across millions of dynamic road intersections and traffic delays.
          </div>
        </div>
      </div>

      {/* Application 2: Computer Internet Routing */}
      <div
        style={{
          transform: `scale(${Math.max(0, app2Progress)})`,
          background: "rgba(6, 14, 34, 0.92)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderRadius: 22,
          padding: "24px 30px",
          border: "1.5px solid rgba(198, 243, 107, 0.4)",
          boxShadow: "0 14px 35px rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "linear-gradient(135deg, #00ff8822, #c6f36b33)",
            border: "2px solid #C6F36B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            boxShadow: "0 0 20px rgba(198, 243, 107, 0.3)",
          }}
        >
          🌐
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#C6F36B",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            COMPUTER NETWORKS
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#FFFFFF",
              marginBottom: 6,
            }}
          >
            OSPF &amp; IS-IS Internet Routing
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.75)",
              lineHeight: 1.4,
            }}
          >
            Routers instantly find the lowest-latency fiber-optic path for global internet data packets.
          </div>
        </div>
      </div>

      {/* Application 3: Transportation & Flight Logistics */}
      <div
        style={{
          transform: `scale(${Math.max(0, app3Progress)})`,
          background: "rgba(6, 14, 34, 0.92)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderRadius: 22,
          padding: "24px 30px",
          border: "1.5px solid rgba(0, 229, 255, 0.4)",
          boxShadow: "0 14px 35px rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "linear-gradient(135deg, #0055ff33, #00e5ff33)",
            border: "2px solid #00E5FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            boxShadow: "0 0 20px rgba(0, 229, 255, 0.3)",
          }}
        >
          ✈️
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#00E5FF",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            TRANSPORTATION SYSTEMS
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#FFFFFF",
              marginBottom: 6,
            }}
          >
            Airline Flight &amp; Transit Networks
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.75)",
              lineHeight: 1.4,
            }}
          >
            Optimizes layovers, fuel consumption, and connecting travel times across multi-city hub networks.
          </div>
        </div>
      </div>
    </div>
  );
};
