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

export const Scene2Chunking: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Scissor cutting movement
  const cutProgress = interpolate(frame % 90, [0, 45, 90], [0, 1, 0]);
  const scissorAngle = interpolate(cutProgress, [0, 1], [0, 28]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={2} stepTitle="SMART CHUNKING & OVERLAP" />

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
              background: "rgba(59, 130, 246, 0.15)",
              border: `1.5px solid ${RAG_THEME.blue}`,
              color: RAG_THEME.cyanSoft,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            STEP 02 / 06
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Chunking & <span style={{ color: RAG_THEME.amber }}>Sliding Overlap</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Splitting huge text into bite-sized context windows
          </p>
        </div>

        {/* Central Visualization Stage */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 900,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          {/* Animated Cutting Action Callout */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 28px",
              borderRadius: 20,
              background: "rgba(15, 23, 42, 0.9)",
              border: "1.5px dashed rgba(245, 158, 11, 0.6)",
              boxShadow: "0 0 25px rgba(245, 158, 11, 0.25)",
            }}
          >
            <div
              style={{
                fontSize: 32,
                transform: `rotate(${scissorAngle}deg)`,
                display: "inline-block",
              }}
            >
              ✂️
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: RAG_THEME.amber }}>
                Recursive Character Splitting
              </div>
              <div style={{ fontSize: 13, color: RAG_THEME.textMuted }}>
                Target: 400 Words / Chunk | Overlap: 80 Words (20%)
              </div>
            </div>
          </div>

          {/* 3 Sequential Overlapping Chunks Container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: "100%",
              maxWidth: 620,
            }}
          >
            {/* Chunk 1 */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 18,
                background: "rgba(15, 23, 42, 0.9)",
                border: "1.5px solid rgba(56, 189, 248, 0.3)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    background: "rgba(56, 189, 248, 0.2)",
                    color: RAG_THEME.cyan,
                    padding: "4px 12px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  CHUNK #212 (Tokens 0 - 400)
                </span>
                <span style={{ fontSize: 13, color: RAG_THEME.textMuted }}>Page 141</span>
              </div>
              <div style={{ fontSize: 15, color: RAG_THEME.textWhite, lineHeight: 1.5 }}>
                "Employees are required to notify HR via official portal prior to initiating resignation..."
              </div>
            </div>

            {/* Overlap Indicator Ribbon 1 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                background: "rgba(245, 158, 11, 0.15)",
                border: "1.5px solid rgba(245, 158, 11, 0.5)",
                padding: "8px 16px",
                borderRadius: 12,
                margin: "-6px 20px",
                zIndex: 5,
              }}
            >
              <span style={{ fontSize: 16 }}>🔗</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: RAG_THEME.amber }}>
                OVERLAP REGION (80 Words Copied Across Both Chunks)
              </span>
            </div>

            {/* Chunk 2 (Target Hero Chunk) */}
            <div
              style={{
                padding: "22px 26px",
                borderRadius: 20,
                background: "rgba(30, 41, 59, 0.95)",
                border: "2px solid #00f0ff",
                boxShadow: "0 0 30px rgba(0, 240, 255, 0.35)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    background: "#00f0ff",
                    color: "#030712",
                    padding: "4px 12px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  CHUNK #213 (Tokens 320 - 720) ★ TARGET
                </span>
                <span style={{ fontSize: 13, color: RAG_THEME.cyan, fontWeight: 700 }}>
                  Page 142 • Notice Period Clause
                </span>
              </div>
              <div style={{ fontSize: 16, color: RAG_THEME.textWhite, lineHeight: 1.6, fontWeight: 600 }}>
                "...prior to initiating resignation. The mandatory notice period duration is{" "}
                <span style={{ color: "#00f0ff", textDecoration: "underline" }}>
                  90 days for full-time engineers
                </span>
                , during which standard duties remain applicable..."
              </div>
            </div>

            {/* Overlap Indicator Ribbon 2 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                background: "rgba(245, 158, 11, 0.15)",
                border: "1.5px solid rgba(245, 158, 11, 0.5)",
                padding: "8px 16px",
                borderRadius: 12,
                margin: "-6px 20px",
                zIndex: 5,
              }}
            >
              <span style={{ fontSize: 16 }}>🔗</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: RAG_THEME.amber }}>
                OVERLAP REGION (Preserves boundary context)
              </span>
            </div>

            {/* Chunk 3 */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 18,
                background: "rgba(15, 23, 42, 0.9)",
                border: "1.5px solid rgba(56, 189, 248, 0.3)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    background: "rgba(56, 189, 248, 0.2)",
                    color: RAG_THEME.cyan,
                    padding: "4px 12px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  CHUNK #214 (Tokens 640 - 1040)
                </span>
                <span style={{ fontSize: 13, color: RAG_THEME.textMuted }}>Page 143</span>
              </div>
              <div style={{ fontSize: 15, color: RAG_THEME.textWhite, lineHeight: 1.5 }}>
                "...standard duties remain applicable. Handover documentation must be completed within the first 45 days..."
              </div>
            </div>
          </div>

          {/* Explanation Callout Box */}
          <div
            style={{
              width: "100%",
              maxWidth: 620,
              padding: "16px 22px",
              borderRadius: 16,
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span style={{ fontSize: 24 }}>💡</span>
            <div style={{ fontSize: 14, color: "#d1fae5", lineHeight: 1.5 }}>
              <strong>Why Overlap is Crucial:</strong> Agar sentence 2 chunks ke border par split ho jaye, toh overlap context ko cut hone se bachata hai!
            </div>
          </div>
        </div>

        {/* Bottom Total Result */}
        <div
          style={{
            fontSize: 16,
            color: RAG_THEME.cyanSoft,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          RESULT: 500 PAGES → 612 INDEXABLE CHUNKS
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
