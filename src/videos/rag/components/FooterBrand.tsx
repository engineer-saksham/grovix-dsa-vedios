import React from "react";
import { useCurrentFrame } from "remotion";
import { RAG_THEME } from "../theme";

export const FooterBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.12) * 0.2 + 0.8;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 48,
        right: 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 28px",
        borderRadius: 22,
        background: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(56, 189, 248, 0.25)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.6)",
        zIndex: 50,
        fontFamily: "'JetBrains Mono', monospace, -apple-system, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: RAG_THEME.emerald,
            boxShadow: `0 0 10px ${RAG_THEME.emerald}`,
            opacity: pulse,
          }}
        />
        <span
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: RAG_THEME.textWhite,
            letterSpacing: 1.5,
          }}
        >
          Follow <span style={{ color: RAG_THEME.cyan }}>@grovix.tech</span>
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(56, 189, 248, 0.12)",
          padding: "6px 14px",
          borderRadius: 12,
          border: "1px solid rgba(56, 189, 248, 0.3)",
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: RAG_THEME.cyanSoft,
            letterSpacing: 1,
          }}
        >
          SAVE & SHARE ↗
        </span>
      </div>
    </div>
  );
};
