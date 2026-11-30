import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  spring,
} from "remotion";
import { RAG_THEME } from "../theme";
import { HeaderHUD } from "../components/HeaderHUD";
import { FooterBrand } from "../components/FooterBrand";

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  const buttonPulse = Math.sin(frame * 0.15) * 0.08 + 1;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={7} stepTitle="FULL ARCHITECTURE RECAP" />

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
              background: "linear-gradient(90deg, rgba(0, 240, 255, 0.2), rgba(59, 130, 246, 0.2))",
              border: `1.5px solid ${RAG_THEME.cyan}`,
              color: RAG_THEME.cyan,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            END-TO-END RECAP
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            The Production <span style={{ color: RAG_THEME.cyan }}>RAG Pipeline</span>
          </h2>
        </div>

        {/* Central Stage: Flow Recap & Brand Card */}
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
          {/* Quick Flowchart Summary */}
          <div
            style={{
              width: "100%",
              padding: "18px 22px",
              borderRadius: 20,
              background: "rgba(15, 23, 42, 0.9)",
              border: "1.5px solid rgba(56, 189, 248, 0.3)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontSize: 13, color: RAG_THEME.cyanSoft, fontWeight: 800 }}>
              SUMMARY CHEATSHEET
            </div>
            <div style={{ fontSize: 13, color: RAG_THEME.textWhite, lineHeight: 1.6 }}>
              1. <strong>Ingestion:</strong> PDF/OCR text clean extraction
              <br />
              2. <strong>Chunking:</strong> 400 words + 20% sliding overlap
              <br />
              3. <strong>Embeddings:</strong> 1536-D semantic vectors
              <br />
              4. <strong>Vector DB:</strong> Pinecone / Milvus HNSW indexing
              <br />
              5. <strong>Search:</strong> Top-K Cosine Similarity retrieval
              <br />
              6. <strong>Augmentation:</strong> Context-grounded LLM inference
            </div>
          </div>

          {/* Caution Callout */}
          <div
            style={{
              width: "100%",
              padding: "14px 20px",
              borderRadius: 16,
              background: "rgba(245, 158, 11, 0.12)",
              border: "1px dashed rgba(245, 158, 11, 0.5)",
              color: "#fde68a",
              fontSize: 14,
              lineHeight: 1.5,
              boxSizing: "border-box",
            }}
          >
            ⚠️ <strong>Golden Rule:</strong> Garbage Chunks In = Hallucinated Answer Out! High quality chunking & embeddings are 90% of RAG success.
          </div>

          {/* Hero Grovix Brand CTA Card */}
          <div
            style={{
              width: "100%",
              padding: "28px 24px",
              borderRadius: 24,
              background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(3, 7, 18, 0.98))",
              border: "2px solid #00f0ff",
              boxShadow: "0 0 50px rgba(0, 240, 255, 0.4)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 16,
              boxSizing: "border-box",
            }}
          >
            {/* Glowing Brand Icon */}
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: "linear-gradient(135deg, #00f0ff, #3b82f6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 36,
                color: "#030712",
                boxShadow: "0 0 35px rgba(0, 240, 255, 0.8)",
              }}
            >
              G
            </div>

            <div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: 3,
                  color: RAG_THEME.textWhite,
                }}
              >
                GROVIX<span style={{ color: RAG_THEME.cyan }}>.TECH</span>
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: RAG_THEME.cyanSoft,
                  letterSpacing: 2,
                  marginTop: 4,
                }}
              >
                MASTER REAL-WORLD SYSTEM DESIGN
              </div>
            </div>

            {/* Glowing Follow Button */}
            <div
              style={{
                marginTop: 8,
                padding: "16px 36px",
                borderRadius: 18,
                background: "linear-gradient(90deg, #00f0ff, #3b82f6)",
                color: "#030712",
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 0 35px rgba(0, 240, 255, 0.7)",
                transform: `scale(${buttonPulse})`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span>🔔</span>
              <span>FOLLOW @grovix.tech</span>
            </div>

            <div
              style={{
                fontSize: 13,
                color: RAG_THEME.textMuted,
                marginTop: 4,
              }}
            >
              Bookmark this video for interview preparation 🔖
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            fontSize: 18,
            color: RAG_THEME.cyan,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          SHARE WITH YOUR DEV NETWORK ↗
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
