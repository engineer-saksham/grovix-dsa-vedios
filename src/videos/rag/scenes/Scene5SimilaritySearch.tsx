import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";
import { RAG_THEME } from "../theme";
import { HeaderHUD } from "../components/HeaderHUD";
import { FooterBrand } from "../components/FooterBrand";

export const Scene5SimilaritySearch: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Laser scanner sweep across chunks
  const laserX = interpolate(frame % 120, [0, 120], [-100, 700]);

  // Retrieval ranks spring in
  const rank1Spring = spring({ frame: frame - 20, fps: 30 });
  const rank2Spring = spring({ frame: frame - 40, fps: 30 });
  const rank3Spring = spring({ frame: frame - 60, fps: 30 });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={5} stepTitle="COSINE SIMILARITY & RETRIEVAL" />

      <div
        style={{
          position: "absolute",
          top: 150,
          left: 48,
          right: 48,
          bottom: 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        {/* Title Badge */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${entrance})`,
            marginTop: 10,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 24px",
              borderRadius: 30,
              background: "rgba(0, 240, 255, 0.15)",
              border: `1.5px solid ${RAG_THEME.cyan}`,
              color: RAG_THEME.cyan,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            STEP 05 / 06
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Query Vector & <span style={{ color: RAG_THEME.cyan }}>Top-K Search</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Isolating the top relevant chunks in under 15 milliseconds
          </p>
        </div>

        {/* Central Search & Ranking Stage */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 620,
            height: 900,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {/* User Query Box */}
          <div
            style={{
              width: "100%",
              padding: "18px 24px",
              borderRadius: 20,
              background: "rgba(15, 23, 42, 0.95)",
              border: "1.5px solid rgba(56, 189, 248, 0.4)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 13, color: RAG_THEME.cyanSoft, fontWeight: 700 }}>
                USER QUESTION
              </span>
              <span
                style={{
                  background: "rgba(0, 240, 255, 0.2)",
                  color: RAG_THEME.cyan,
                  padding: "2px 10px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                RUNTIME QUERY
              </span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: RAG_THEME.textWhite }}>
              "Notice period kitne din ka hota hai?"
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 12,
                color: RAG_THEME.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              → Query Embedding: [ +0.0381, -0.8714, +0.4502, ... ]
            </div>
          </div>

          {/* Cosine Filter Scan Graphic */}
          <div
            style={{
              position: "relative",
              width: "100%",
              padding: "12px 20px",
              borderRadius: 14,
              background: "rgba(3, 7, 18, 0.7)",
              border: "1px dashed rgba(0, 240, 255, 0.4)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            <span style={{ fontSize: 14, color: RAG_THEME.cyanSoft, fontWeight: 700 }}>
              ⚡ HNSW Cosine Search (612 Chunks Scanned)
            </span>
            <span
              style={{
                background: "#10b981",
                color: "#030712",
                padding: "4px 10px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 900,
              }}
            >
              12ms LATENCY
            </span>

            {/* Glowing sweep bar */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: laserX,
                width: 60,
                background: "linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.4), transparent)",
              }}
            />
          </div>

          {/* Top 3 Retrieved Chunks */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {/* Rank 1 Hero Result */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 20,
                background: "rgba(30, 41, 59, 0.95)",
                border: "2px solid #00f0ff",
                boxShadow: "0 0 35px rgba(0, 240, 255, 0.4)",
                transform: `scale(${rank1Spring})`,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      background: "#00f0ff",
                      color: "#030712",
                      padding: "4px 10px",
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: 900,
                    }}
                  >
                    RANK #1
                  </span>
                  <span style={{ fontSize: 14, color: RAG_THEME.textWhite, fontWeight: 800 }}>
                    Chunk #213 (Page 142)
                  </span>
                </div>
                <span style={{ color: "#00f0ff", fontSize: 16, fontWeight: 900 }}>
                  Similarity: 0.96 ★★★
                </span>
              </div>
              <div style={{ fontSize: 15, color: "#f1f5f9", lineHeight: 1.5 }}>
                "...The mandatory notice period duration is{" "}
                <span style={{ color: "#00f0ff", fontWeight: 800 }}>
                  90 days for full-time engineers
                </span>
                ..."
              </div>
            </div>

            {/* Rank 2 Result */}
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 16,
                background: "rgba(15, 23, 42, 0.85)",
                border: "1.5px solid rgba(56, 189, 248, 0.3)",
                transform: `scale(${rank2Spring})`,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      background: "rgba(56, 189, 248, 0.2)",
                      color: RAG_THEME.cyanSoft,
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    RANK #2
                  </span>
                  <span style={{ fontSize: 13, color: RAG_THEME.textWhite, fontWeight: 700 }}>
                    Chunk #214 (Page 143)
                  </span>
                </div>
                <span style={{ color: RAG_THEME.cyanSoft, fontSize: 14, fontWeight: 800 }}>
                  Similarity: 0.89
                </span>
              </div>
              <div style={{ fontSize: 13, color: RAG_THEME.textMuted }}>
                "Handover documentation must be completed within the first 45 days of notice period..."
              </div>
            </div>

            {/* Rank 3 Result */}
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 16,
                background: "rgba(15, 23, 42, 0.85)",
                border: "1.5px solid rgba(56, 189, 248, 0.2)",
                transform: `scale(${rank3Spring})`,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      background: "rgba(56, 189, 248, 0.15)",
                      color: RAG_THEME.textMuted,
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    RANK #3
                  </span>
                  <span style={{ fontSize: 13, color: RAG_THEME.textWhite, fontWeight: 700 }}>
                    Chunk #212 (Page 141)
                  </span>
                </div>
                <span style={{ color: RAG_THEME.textMuted, fontSize: 14, fontWeight: 700 }}>
                  Similarity: 0.84
                </span>
              </div>
              <div style={{ fontSize: 13, color: RAG_THEME.textMuted }}>
                "Employees are required to notify HR via official portal prior to initiating..."
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            fontSize: 16,
            color: RAG_THEME.cyan,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          609 IRRELEVANT CHUNKS FILTERED OUT IN 12ms!
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
