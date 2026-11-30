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

export const Scene3Embeddings: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Vector points convergence animation
  const animProgress = interpolate(frame, [30, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Coordinates in vector plane
  // Point A (Notice Period)
  const ptA = { x: 260, y: 220 };
  // Point B (Resignation Duration) moves close to A
  const ptB_initial = { x: 480, y: 400 };
  const ptB_final = { x: 290, y: 240 };
  const ptB_x = interpolate(animProgress, [0, 1], [ptB_initial.x, ptB_final.x]);
  const ptB_y = interpolate(animProgress, [0, 1], [ptB_initial.y, ptB_final.y]);

  // Point C (Unrelated: Chocolate Cake)
  const ptC = { x: 120, y: 460 };

  const similarityScore = (0.7 + animProgress * 0.24).toFixed(2);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={3} stepTitle="VECTOR EMBEDDINGS (1536-D)" />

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
              background: "rgba(168, 85, 247, 0.15)",
              border: `1.5px solid ${RAG_THEME.purple}`,
              color: "#d8b4fe",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            STEP 03 / 06
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Semantic Meaning → <span style={{ color: RAG_THEME.purple }}>Vectors</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Words change, but semantic mathematical coordinates remain identical
          </p>
        </div>

        {/* Central Vector Space Plane */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 620,
            height: 520,
            borderRadius: 24,
            background: "rgba(15, 23, 42, 0.92)",
            border: "2px solid rgba(168, 85, 247, 0.4)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(168, 85, 247, 0.25)",
            overflow: "hidden",
            boxSizing: "border-box",
            padding: 24,
          }}
        >
          {/* Plane Grid & Axes */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(to right, rgba(168, 85, 247, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(168, 85, 247, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 16,
              left: 20,
              fontSize: 13,
              fontWeight: 800,
              color: RAG_THEME.purple,
            }}
          >
            MULTI-DIMENSIONAL EMBEDDING SPACE (1536-D)
          </div>

          {/* SVG Vector Distance Line between A and B */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <line
              x1={ptA.x}
              y1={ptA.y}
              x2={ptB_x}
              y2={ptB_y}
              stroke="#00f0ff"
              strokeWidth="2.5"
              strokeDasharray="6,4"
            />
          </svg>

          {/* Point A Node */}
          <div
            style={{
              position: "absolute",
              left: ptA.x - 12,
              top: ptA.y - 12,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: "#00f0ff",
                boxShadow: "0 0 20px #00f0ff",
              }}
            />
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                background: "rgba(0, 240, 255, 0.18)",
                border: "1px solid #00f0ff",
                color: "#e0f2fe",
                fontSize: 14,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              "Notice period kitne din ka hai?"
            </div>
          </div>

          {/* Point B Node */}
          <div
            style={{
              position: "absolute",
              left: ptB_x - 12,
              top: ptB_y - 12,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: "#10b981",
                boxShadow: "0 0 20px #10b981",
              }}
            />
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                background: "rgba(16, 185, 129, 0.18)",
                border: "1px solid #10b981",
                color: "#d1fae5",
                fontSize: 14,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              "Resign ke baad kitne din kaam karna hoga?"
            </div>
          </div>

          {/* Point C Node (Unrelated) */}
          <div
            style={{
              position: "absolute",
              left: ptC.x - 10,
              top: ptC.y - 10,
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: 0.65,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "#ef4444",
                boxShadow: "0 0 15px #ef4444",
              }}
            />
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                background: "rgba(239, 68, 68, 0.15)",
                border: "1px solid #ef4444",
                color: "#fca5a5",
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              "Chocolate cake kaise banaye?" (Cosine: 0.12)
            </div>
          </div>

          {/* Live Similarity Floating HUD Badge */}
          <div
            style={{
              position: "absolute",
              bottom: 20,
              right: 20,
              padding: "10px 18px",
              borderRadius: 14,
              background: "rgba(15, 23, 42, 0.9)",
              border: "1.5px solid #00f0ff",
              boxShadow: "0 0 20px rgba(0, 240, 255, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 13, color: RAG_THEME.textMuted }}>Cosine Similarity:</span>
            <span style={{ fontSize: 18, fontWeight: 900, color: "#00f0ff" }}>
              {similarityScore} ★ MATCH
            </span>
          </div>
        </div>

        {/* Vector Array Visualization Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 620,
            padding: "18px 24px",
            borderRadius: 18,
            background: "rgba(15, 23, 42, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              color: RAG_THEME.textMuted,
              marginBottom: 8,
            }}
          >
            <span>EMBEDDING VECTOR ARRAY (DIMENSION = 1536)</span>
            <span style={{ color: RAG_THEME.purple, fontWeight: 700 }}>text-embedding-3-small</span>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              color: RAG_THEME.cyanSoft,
              letterSpacing: 1,
              background: "rgba(3, 7, 18, 0.6)",
              padding: "12px 16px",
              borderRadius: 12,
              border: "1px solid rgba(56, 189, 248, 0.2)",
            }}
          >
            [ +0.0241, -0.8912, +0.4120, +0.0093, -0.3184, ... +0.1582 ]
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            fontSize: 16,
            color: RAG_THEME.purple,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          ALL 612 CHUNKS TRANSFORMED INTO 1536-D VECTORS
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
