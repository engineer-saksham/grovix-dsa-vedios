import React from "react";

export type NodeDistState = {
  id: string;
  dist: number | string;
  isVisited: boolean;
  isActive: boolean;
};

export type DijkstraHUDProps = {
  phaseTitle: string;
  phaseSubtitle?: string;
  nodesState: NodeDistState[];
  currentSubtitle: string;
  visible?: boolean;
};

export const DijkstraHUD: React.FC<DijkstraHUDProps> = ({
  phaseTitle,
  phaseSubtitle,
  nodesState,
  currentSubtitle,
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        zIndex: 100,
      }}
    >
      {/* 1. TOP EPISODIC HEADER */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Brand Tag & Algorithm Title */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                backgroundColor: "#00E5FF",
                boxShadow: "0 0 14px #00E5FF",
              }}
            />
            <span
              style={{
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 3,
                color: "#00E5FF",
                textTransform: "uppercase",
              }}
            >
              GROVIX INFOTECH · DSA VISUALIZED
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              textShadow: "0 0 25px rgba(0, 229, 255, 0.4)",
            }}
          >
            DIJKSTRA&apos;S ALGORITHM
          </h1>
        </div>

        {/* Current Phase Pill */}
        <div
          style={{
            background: "rgba(6, 14, 34, 0.85)",
            border: "1.5px solid rgba(0, 229, 255, 0.4)",
            borderRadius: 14,
            padding: "10px 18px",
            textAlign: "right",
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: "rgba(255, 255, 255, 0.5)",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            CURRENT PHASE
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 900,
              color: "#C6F36B",
              letterSpacing: 0.8,
              marginTop: 2,
            }}
          >
            {phaseTitle}
          </div>
          {phaseSubtitle && (
            <div
              style={{
                fontSize: 11,
                color: "#00E5FF",
                marginTop: 2,
                fontWeight: 700,
              }}
            >
              {phaseSubtitle}
            </div>
          )}
        </div>
      </div>

      {/* 2. DISTANCE TABLE / PRIORITY QUEUE STRIP */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 48,
          right: 48,
          background: "rgba(5, 12, 28, 0.88)",
          borderRadius: 18,
          padding: "14px 22px",
          border: "1px solid rgba(0, 229, 255, 0.25)",
          boxShadow: "0 12px 35px rgba(0, 0, 0, 0.6)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 2,
            color: "rgba(255, 255, 255, 0.5)",
            textTransform: "uppercase",
          }}
        >
          DISTANCE TABLE:
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {nodesState.map((n) => {
            const isSettled = n.isVisited;
            const isCur = n.isActive;
            const badgeBg = isCur
              ? "rgba(198, 243, 107, 0.2)"
              : isSettled
              ? "rgba(0, 229, 255, 0.12)"
              : "rgba(255, 255, 255, 0.04)";
            const badgeBorder = isCur
              ? "#C6F36B"
              : isSettled
              ? "rgba(0, 229, 255, 0.45)"
              : "rgba(255, 255, 255, 0.1)";
            const textColor = isCur
              ? "#C6F36B"
              : isSettled
              ? "#00E5FF"
              : "rgba(255, 255, 255, 0.7)";

            return (
              <div
                key={n.id}
                style={{
                  background: badgeBg,
                  border: `1.5px solid ${badgeBorder}`,
                  borderRadius: 10,
                  padding: "6px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: isCur ? "0 0 14px rgba(198, 243, 107, 0.4)" : "none",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {n.id}
                </span>
                <span
                  style={{
                    width: 1,
                    height: 12,
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                  }}
                />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    fontFamily: "'Segoe UI', Roboto, monospace",
                    color: textColor,
                  }}
                >
                  {n.dist}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DYNAMIC CINEMATIC SUBTITLE BAR (Bottom Overlay) */}
      {currentSubtitle && (
        <div
          style={{
            position: "absolute",
            bottom: 90,
            left: 48,
            right: 48,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              maxWidth: 960,
              background: "rgba(3, 8, 22, 0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: 20,
              padding: "18px 34px",
              border: "1.5px solid rgba(0, 229, 255, 0.35)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 229, 255, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.45,
                color: "#FFFFFF",
                letterSpacing: 0.5,
              }}
            >
              {highlightKeywords(currentSubtitle)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Subtitle keyword highlighter helper
function highlightKeywords(text: string) {
  const keywords = [
    "Dijkstra's Algorithm",
    "Google Maps",
    "Your Home",
    "Home",
    "Main Road Junction",
    "City Market",
    "City Hospital",
    "Railway Station",
    "travel time",
    "shortest route",
    "optimal path",
    "Infinity",
    "0",
    "1 minute",
    "2 minutes",
    "3 minutes",
    "4 minutes",
    "5 minutes",
    "6 minutes",
    "7 minutes",
    "10 minutes",
    "7 MINUTES",
    "GROVIX.TECH",
    "Grovix",
  ];

  const regex = new RegExp(`(${keywords.map(k => escapeRegExp(k)).join("|")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) => {
    const isKeyword = keywords.some(
      (k) => k.toLowerCase() === part.toLowerCase()
    );
    if (!isKeyword) return <span key={index}>{part}</span>;

    const isHighlight =
      part.toLowerCase().includes("dijkstra") ||
      part.toLowerCase().includes("shortest") ||
      part.toLowerCase().includes("optimal") ||
      part.toLowerCase().includes("grovix");

    return (
      <span
        key={index}
        style={{
          color: isHighlight ? "#C6F36B" : "#00E5FF",
          fontWeight: 900,
          textShadow: `0 0 10px ${isHighlight ? "#C6F36B66" : "#00E5FF66"}`,
        }}
      >
        {part}
      </span>
    );
  });
}

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

