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

export const Scene1Extraction: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 110 },
  });

  // Laser scanner movement
  const scanY = interpolate(Math.sin(frame * 0.08), [-1, 1], [20, 260]);

  // Text stream typing animation
  const typedCount = Math.min(
    Math.floor(frame * 1.8),
    "def extract_and_clean(pdf_path):\n    raw_stream = PyPDFLoader(pdf_path).load()\n    cleaned_text = sanitize_noise(raw_stream)\n    return clean_tokens  # 482,190 chars".length
  );
  const codeText = "def extract_and_clean(pdf_path):\n    raw_stream = PyPDFLoader(pdf_path).load()\n    cleaned_text = sanitize_noise(raw_stream)\n    return clean_tokens  # 482,190 chars".slice(
    0,
    typedCount
  );

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={1} stepTitle="DOCUMENT EXTRACTION & OCR" />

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
            STEP 01 / 06
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Text Extraction & <span style={{ color: RAG_THEME.cyan }}>OCR Scanning</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Converting raw complex formats into clean structured text
          </p>
        </div>

        {/* Central Ingestion & Scanner Stage */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 900,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          {/* Top Sources Row */}
          <div
            style={{
              display: "flex",
              gap: 16,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {[
              { label: "PDF Documents", icon: "📄", color: "#ef4444" },
              { label: "Scanned OCR", icon: "📷", color: "#3b82f6" },
              { label: "Word / DOCX", icon: "📝", color: "#8b5cf6" },
              { label: "Notion / Web", icon: "🌐", color: "#10b981" },
            ].map((source, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  maxWidth: 210,
                  padding: "16px 14px",
                  borderRadius: 18,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1px solid ${source.color}66`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: `0 8px 24px rgba(0,0,0,0.5)`,
                }}
              >
                <span style={{ fontSize: 32 }}>{source.icon}</span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: RAG_THEME.textWhite,
                    textAlign: "center",
                  }}
                >
                  {source.label}
                </span>
              </div>
            ))}
          </div>

          {/* Downward Connector Arrow */}
          <div style={{ color: RAG_THEME.cyan, fontSize: 24, fontWeight: 900 }}>
            ▼ ▼ ▼
          </div>

          {/* Center OCR Scanner Card */}
          <div
            style={{
              position: "relative",
              width: 580,
              height: 300,
              borderRadius: 24,
              background: "rgba(15, 23, 42, 0.92)",
              border: "2px solid rgba(56, 189, 248, 0.4)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 240, 255, 0.2)",
              padding: 24,
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            {/* Header of Scanner */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#10b981" }} />
                <span style={{ fontSize: 13, color: RAG_THEME.textMuted, marginLeft: 8 }}>
                  ocr_ingestion_pipeline.py
                </span>
              </div>
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.2)",
                  color: "#10b981",
                  border: "1px solid #10b981",
                  padding: "4px 12px",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                LIVE SCANNING
              </div>
            </div>

            {/* Simulated Document content being scanned */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, opacity: 0.7 }}>
              <div style={{ height: 10, width: "80%", background: "rgba(255,255,255,0.3)", borderRadius: 4 }} />
              <div style={{ height: 10, width: "95%", background: "rgba(255,255,255,0.25)", borderRadius: 4 }} />
              <div style={{ height: 10, width: "65%", background: "rgba(255,255,255,0.2)", borderRadius: 4 }} />
              <div style={{ height: 10, width: "88%", background: "rgba(255,255,255,0.3)", borderRadius: 4 }} />
              <div style={{ height: 10, width: "70%", background: "rgba(255,255,255,0.25)", borderRadius: 4 }} />
            </div>

            {/* Glowing Laser Scan Line */}
            <div
              style={{
                position: "absolute",
                top: scanY,
                left: 0,
                right: 0,
                height: 3,
                background: "linear-gradient(90deg, transparent, #00f0ff, #fff, #00f0ff, transparent)",
                boxShadow: "0 0 20px #00f0ff, 0 0 40px #00f0ff",
              }}
            />
          </div>

          {/* Clean Output Stream Terminal */}
          <div
            style={{
              width: 580,
              padding: "18px 24px",
              borderRadius: 18,
              background: "rgba(3, 7, 18, 0.85)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <span style={{ fontSize: 13, color: "#10b981", fontWeight: 700 }}>
                ✓ EXTRACTED UNICODE STREAM
              </span>
              <span style={{ fontSize: 13, color: RAG_THEME.textMuted }}>
                482,190 Characters Cleaned
              </span>
            </div>
            <pre
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.6,
                color: RAG_THEME.textWhite,
                whiteSpace: "pre-wrap",
              }}
            >
              {codeText}
              <span style={{ color: RAG_THEME.cyan, animation: "blink 1s infinite" }}>_</span>
            </pre>
          </div>
        </div>

        {/* Bottom Tools Callout */}
        <div
          style={{
            display: "flex",
            gap: 20,
            alignItems: "center",
            padding: "10px 24px",
            borderRadius: 16,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span style={{ color: RAG_THEME.textMuted, fontSize: 14 }}>Production Extractors:</span>
          <span style={{ color: RAG_THEME.cyan, fontSize: 15, fontWeight: 700 }}>PyPDF</span>
          <span style={{ color: RAG_THEME.textMuted }}>•</span>
          <span style={{ color: RAG_THEME.cyan, fontSize: 15, fontWeight: 700 }}>Unstructured.io</span>
          <span style={{ color: RAG_THEME.textMuted }}>•</span>
          <span style={{ color: RAG_THEME.cyan, fontSize: 15, fontWeight: 700 }}>Tesseract OCR</span>
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
