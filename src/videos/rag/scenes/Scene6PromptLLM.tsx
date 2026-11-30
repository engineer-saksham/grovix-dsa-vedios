import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  spring,
} from "remotion";
import { RAG_THEME } from "../theme";
import { HeaderHUD } from "../components/HeaderHUD";
import { FooterBrand } from "../components/FooterBrand";

export const Scene6PromptLLM: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Typewriter effect for LLM output
  const fullAnswer =
    "According to Company Policy (Page 142, Chunk #213), the mandatory notice period for full-time engineers is exactly 90 days.";
  const charsShown = Math.min(
    Math.floor(frame * 1.5),
    fullAnswer.length
  );
  const displayedAnswer = fullAnswer.slice(0, charsShown);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={6} stepTitle="AUGMENTATION & LLM GENERATION" />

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
              background: "linear-gradient(90deg, rgba(0, 240, 255, 0.2), rgba(16, 185, 129, 0.2))",
              border: `1.5px solid ${RAG_THEME.cyan}`,
              color: RAG_THEME.cyan,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            STEP 06 / 06 (FINAL STEP)
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Prompt Augmentation & <span style={{ color: "#10b981" }}>LLM Response</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Injecting retrieved facts into LLM for 100% grounded generation
          </p>
        </div>

        {/* Central Stage: Augmented Prompt -> LLM -> Final Answer */}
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
          {/* Augmented Prompt Box */}
          <div
            style={{
              width: "100%",
              padding: "20px 24px",
              borderRadius: 20,
              background: "rgba(15, 23, 42, 0.95)",
              border: "1.5px solid rgba(168, 85, 247, 0.5)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.7)",
              boxSizing: "border-box",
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
              <span style={{ fontSize: 13, color: RAG_THEME.purple, fontWeight: 800 }}>
                [A] AUGMENTED PROMPT SENT TO LLM
              </span>
              <span style={{ fontSize: 12, color: RAG_THEME.textMuted }}>Tokens: ~520</span>
            </div>

            <div
              style={{
                background: "rgba(3, 7, 18, 0.7)",
                padding: "12px 16px",
                borderRadius: 12,
                fontSize: 13,
                color: "#e2e8f0",
                lineHeight: 1.6,
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <span style={{ color: "#f59e0b", fontWeight: 700 }}>SYSTEM:</span> Answer ONLY from
              provided Context. Do NOT hallucinate.
              <br />
              <span style={{ color: "#00f0ff", fontWeight: 700 }}>CONTEXT:</span> [Chunk #213]:
              "Notice period duration is 90 days for full-time engineers..."
              <br />
              <span style={{ color: "#10b981", fontWeight: 700 }}>USER:</span> What is the notice
              period?
            </div>
          </div>

          {/* Flow Arrow */}
          <div style={{ color: RAG_THEME.cyan, fontSize: 24, fontWeight: 900 }}>
            ▼ [G] LLM INFERENCE (GPT-4o / Claude / Gemini) ▼
          </div>

          {/* Final Generated Output Card */}
          <div
            style={{
              width: "100%",
              padding: "22px 26px",
              borderRadius: 22,
              background: "rgba(16, 185, 129, 0.12)",
              border: "2px solid #10b981",
              boxShadow: "0 0 40px rgba(16, 185, 129, 0.35)",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: "#10b981",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    color: "#030712",
                    fontSize: 14,
                  }}
                >
                  ✓
                </div>
                <span style={{ fontSize: 15, fontWeight: 900, color: "#a7f3d0" }}>
                  FINAL GROUNDED ANSWER
                </span>
              </div>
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
                100% ACCURATE
              </span>
            </div>

            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: RAG_THEME.textWhite,
                lineHeight: 1.6,
              }}
            >
              "{displayedAnswer}
              <span style={{ color: "#10b981" }}>|</span>"
            </div>

            {/* Citation verification pills */}
            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 16,
              }}
            >
              <span
                style={{
                  background: "rgba(0, 240, 255, 0.15)",
                  color: RAG_THEME.cyan,
                  border: "1px solid rgba(0, 240, 255, 0.4)",
                  padding: "4px 12px",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                📄 Source: Page 142
              </span>
              <span
                style={{
                  background: "rgba(16, 185, 129, 0.15)",
                  color: "#6ee7b7",
                  border: "1px solid rgba(16, 185, 129, 0.4)",
                  padding: "4px 12px",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                ⚡ Latency: 1.8s
              </span>
              <span
                style={{
                  background: "rgba(168, 85, 247, 0.15)",
                  color: "#d8b4fe",
                  border: "1px solid rgba(168, 85, 247, 0.4)",
                  padding: "4px 12px",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                🛡️ Zero Hallucination
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            fontSize: 16,
            color: "#10b981",
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          COMPLETE RAG CYCLE EXECUTED IN &lt; 2 SECONDS
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
