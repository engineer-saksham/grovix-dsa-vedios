import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../brand/theme";

type Props = {
  act: string;
  title: string;
  subtitle: string;
  showTradeCard?: boolean;
  fadeDuration?: number;
};

export const HUDOverlay: React.FC<Props> = ({
  act,
  title,
  subtitle,
  showTradeCard = false,
  fadeDuration = 15,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, fadeDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardSlide = interpolate(frame, [15, 35], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        fontFamily: "'Segoe UI', Roboto, -apple-system, sans-serif",
        opacity: fadeIn,
      }}
    >
      {/* 1. Top Futuristic Header Badge */}
      <div
        style={{
          position: "absolute",
          top: 70,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Ticker Capsule */}
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 30,
              backgroundColor: "rgba(6, 14, 32, 0.9)",
              border: `1.5px solid ${COLORS.cyan}`,
              boxShadow: `0 0 25px ${COLORS.cyan}40`,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#C6F36B",
                boxShadow: "0 0 8px #C6F36B",
              }}
            />
            <span
              style={{
                color: "#f2f7ff",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
              }}
            >
              NOVA TECHNOLOGIES
            </span>
            <span style={{ color: COLORS.cyan, fontSize: 13, fontWeight: 700 }}>
              (₹)
            </span>
          </div>
        </div>

        {/* Real-World Tag */}
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 20,
            backgroundColor: "rgba(6, 14, 32, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#8FA3C7",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          ● 6-DAY HISTORICAL WINDOW
        </div>
      </div>

      {/* 2. Trade Execution Summary Holographic Card (Scene 6) */}
      {showTradeCard && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 70,
            right: 70,
            padding: "30px 34px",
            borderRadius: 22,
            backgroundColor: "rgba(6, 14, 32, 0.95)",
            border: "2px solid #C6F36B",
            boxShadow:
              "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(198, 243, 107, 0.35)",
            transform: `translateY(${cardSlide}px)`,
            zIndex: 60,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#C6F36B",
              marginBottom: 16,
              textTransform: "uppercase",
            }}
          >
            HISTORICAL TRADE ANALYSIS · SINGLE TRANSACTION
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: "rgba(18, 30, 20, 0.7)",
                border: "1px solid rgba(198, 243, 107, 0.3)",
                marginRight: 14,
              }}
            >
              <div
                style={{
                  color: "#8FA3C7",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                BUY ENTRY (TUESDAY)
              </div>
              <div
                style={{
                  color: "#C6F36B",
                  fontSize: 38,
                  fontWeight: 900,
                  marginTop: 4,
                }}
              >
                ₹1
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: "rgba(35, 20, 15, 0.7)",
                border: "1px solid rgba(255, 170, 112, 0.3)",
              }}
            >
              <div
                style={{
                  color: "#8FA3C7",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                SELL EXIT (FRIDAY)
              </div>
              <div
                style={{
                  color: "#FFAA70",
                  fontSize: 38,
                  fontWeight: 900,
                  marginTop: 4,
                }}
              >
                ₹6
              </div>
            </div>
          </div>

          {/* Profit Banner */}
          <div
            style={{
              padding: "18px 24px",
              borderRadius: 14,
              backgroundColor: "rgba(198, 243, 107, 0.12)",
              border: "1.5px solid #C6F36B",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  color: "#8FA3C7",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                }}
              >
                MAXIMUM SPREAD
              </div>
              <div
                style={{
                  color: "#C6F36B",
                  fontSize: 26,
                  fontWeight: 900,
                  letterSpacing: 1,
                }}
              >
                PROFIT: ₹5 PER SHARE
              </div>
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: "#C6F36B",
                textShadow: "0 0 16px #C6F36B",
              }}
            >
              +500%
            </div>
          </div>
        </div>
      )}

      {/* 3. Bottom Documentary Caption Box */}
      <div
        style={{
          position: "absolute",
          left: 50,
          right: 50,
          bottom: 75,
          padding: "22px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(6, 14, 32, 0.92)",
          border: "1.5px solid rgba(0, 229, 255, 0.35)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 229, 255, 0.15)",
          backdropFilter: "blur(14px)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: COLORS.cyan,
            letterSpacing: 3,
            marginBottom: 8,
            textTransform: "uppercase",
          }}
        >
          {act}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: "#f2f7ff",
            letterSpacing: 0.5,
            marginBottom: 6,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 14,
            lineHeight: 1.5,
            color: "#8FA3C7",
            fontWeight: 500,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

