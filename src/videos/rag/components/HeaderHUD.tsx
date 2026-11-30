import React from "react";
import { useCurrentFrame } from "remotion";
import { RAG_THEME } from "../theme";

interface HeaderHUDProps {
  currentStep?: number; // 0 for hook, 1-6 for steps, 7 for outro
  stepTitle?: string;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  currentStep = 0,
  stepTitle = "RAG PIPELINE MASTERCLASS",
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 0.2 + 0.8;

  const totalSteps = 6;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 48,
        right: 48,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        zIndex: 50,
        fontFamily: "'JetBrains Mono', monospace, -apple-system, sans-serif",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          borderRadius: 20,
          background: "rgba(15, 23, 42, 0.75)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
        }}
      >
        {/* Brand Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #00f0ff, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px rgba(0, 240, 255, 0.6)",
              fontWeight: 900,
              fontSize: 22,
              color: "#030712",
            }}
          >
            G
          </div>
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: 2,
                color: RAG_THEME.textWhite,
              }}
            >
              GROVIX<span style={{ color: RAG_THEME.cyan }}>.TECH</span>
            </div>
            <div
              style={{
                fontSize: 12,
                color: RAG_THEME.cyanSoft,
                letterSpacing: 1,
              }}
            >
              SYSTEM DESIGN & AI
            </div>
          </div>
        </div>

        {/* Live Step Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 12,
            background:
              currentStep > 0 && currentStep <= 6
                ? "rgba(14, 165, 233, 0.2)"
                : "rgba(168, 85, 247, 0.2)",
            border: `1px solid ${
              currentStep > 0 && currentStep <= 6
                ? RAG_THEME.cyan
                : RAG_THEME.purple
            }`,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor:
                currentStep > 0 && currentStep <= 6
                  ? RAG_THEME.cyan
                  : RAG_THEME.purple,
              opacity: pulse,
              boxShadow: `0 0 10px ${
                currentStep > 0 && currentStep <= 6
                  ? RAG_THEME.cyan
                  : RAG_THEME.purple
              }`,
            }}
          />
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: RAG_THEME.textWhite,
            }}
          >
            {currentStep === 0
              ? "THE PROBLEM"
              : currentStep === 7
              ? "FULL ARCHITECTURE"
              : `STEP ${currentStep} OF 6`}
          </span>
        </div>
      </div>

      {/* Progress Pills for Steps 1-6 */}
      <div
        style={{
          display: "flex",
          gap: 8,
          padding: "0 6px",
        }}
      >
        {Array.from({ length: totalSteps }).map((_, i) => {
          const stepNum = i + 1;
          const isActive = currentStep === stepNum;
          const isDone = currentStep > stepNum;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 4,
                backgroundColor: isDone
                  ? RAG_THEME.cyan
                  : isActive
                  ? RAG_THEME.cyanSoft
                  : "rgba(255, 255, 255, 0.12)",
                boxShadow:
                  isActive || isDone
                    ? `0 0 12px ${RAG_THEME.cyanSoft}`
                    : "none",
                transition: "all 0.3s ease",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
