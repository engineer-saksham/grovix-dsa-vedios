import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  spring,
} from "remotion";
import { RAG_THEME } from "../theme";
import { HeaderHUD } from "../components/HeaderHUD";
import { FooterBrand } from "../components/FooterBrand";

export const Scene4VectorDB: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={4} stepTitle="VECTOR DATABASE STORAGE" />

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
              background: "rgba(16, 185, 129, 0.15)",
              border: `1.5px solid ${RAG_THEME.emerald}`,
              color: "#6ee7b7",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            STEP 04 / 06
          </div>
          <h2
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: RAG_THEME.textWhite,
              margin: 0,
            }}
          >
            Vector Database & <span style={{ color: RAG_THEME.emerald }}>HNSW Index</span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: RAG_THEME.textMuted,
              marginTop: 8,
              marginBottom: 0,
            }}
          >
            Why standard SQL fails & how Vector DBs search in sub-milliseconds
          </p>
        </div>

        {/* Central Stage: Vector DB Storage Cluster */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 620,
            height: 520,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          {/* 3D Wireframe Glowing Database Vault */}
          <div
            style={{
              position: "relative",
              width: 380,
              height: 240,
              borderRadius: 28,
              background: "linear-gradient(145deg, rgba(16, 185, 129, 0.15), rgba(15, 23, 42, 0.95))",
              border: "2.5px solid #10b981",
              boxShadow: "0 0 50px rgba(16, 185, 129, 0.35)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontSize: 44, marginBottom: 8 }}>🗄️⚡</div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: RAG_THEME.textWhite,
                letterSpacing: 1.5,
              }}
            >
              VECTOR INDEX VAULT
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#6ee7b7",
                marginTop: 6,
              }}
            >
              HNSW Graph • Approximate Nearest Neighbor
            </div>
            <div
              style={{
                marginTop: 16,
                padding: "6px 16px",
                borderRadius: 10,
                background: "rgba(16, 185, 129, 0.25)",
                border: "1px solid #10b981",
                fontSize: 13,
                fontWeight: 800,
                color: "#a7f3d0",
              }}
            >
              SEARCH SPEED: &lt; 4.2ms
            </div>
          </div>

          {/* Top Industry Vector DBs Pills */}
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              width: "100%",
            }}
          >
            {[
              { name: "Pinecone", color: "#00f0ff" },
              { name: "Milvus", color: "#3b82f6" },
              { name: "Qdrant", color: "#ec4899" },
              { name: "Weaviate", color: "#10b981" },
              { name: "ChromaDB", color: "#f59e0b" },
            ].map((db, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 18px",
                  borderRadius: 14,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1.5px solid ${db.color}88`,
                  color: RAG_THEME.textWhite,
                  fontSize: 14,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: `0 4px 15px rgba(0,0,0,0.5)`,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: db.color }} />
                {db.name}
              </div>
            ))}
          </div>

          {/* Comparison Card: SQL vs Vector DB */}
          <div
            style={{
              width: "100%",
              display: "flex",
              gap: 14,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "16px 18px",
                borderRadius: 16,
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.4)",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: "#fca5a5", marginBottom: 6 }}>
                ❌ Traditional SQL (MySQL/Postgres)
              </div>
              <div style={{ fontSize: 12, color: RAG_THEME.textMuted, lineHeight: 1.4 }}>
                Only exact string search (LIKE '%notice%'). Slow O(N) scan. Zero semantic comprehension.
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "16px 18px",
                borderRadius: 16,
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: "#6ee7b7", marginBottom: 6 }}>
                ✓ Dedicated Vector DB
              </div>
              <div style={{ fontSize: 12, color: RAG_THEME.textMuted, lineHeight: 1.4 }}>
                Sub-millisecond cosine distance. Scales to billions of embeddings with high recall.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            fontSize: 16,
            color: RAG_THEME.emerald,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          STEP 4 READY: 612 CHUNKS INDEXED IN CLUSTER
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
