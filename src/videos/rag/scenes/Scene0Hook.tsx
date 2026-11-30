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

export const Scene0Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Entrance spring
  const titleSpring = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Floating 3D PDF stack rotation
  const docTiltX = interpolate(Math.sin(frame * 0.04), [-1, 1], [15, 25]);
  const docTiltY = interpolate(Math.cos(frame * 0.03), [-1, 1], [-20, -10]);
  const docFloatY = interpolate(Math.sin(frame * 0.05), [-1, 1], [-12, 12]);

  // Stage progress inside scene (540 frames total)
  // 0 - 180: 500 Page PDF problem
  // 180 - 360: LLM Chat limit & Hallucination alert
  // 360 - 540: "600 chunks mein se 5 kaise?" -> Enter RAG
  const phase1 = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const phase2 = interpolate(frame, [170, 200], [0, 1], { extrapolateRight: "clamp" });
  const phase3 = interpolate(frame, [350, 380], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', -apple-system, sans-serif",
      }}
    >
      <HeaderHUD currentStep={0} stepTitle="THE 500-PAGE PDF PROBLEM" />

      {/* Main Stage Content */}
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
        {/* Main Hook Header */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${titleSpring})`,
            marginTop: 20,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 24px",
              borderRadius: 30,
              background: "linear-gradient(90deg, rgba(239, 68, 68, 0.2), rgba(245, 158, 11, 0.2))",
              border: "1px solid rgba(239, 68, 68, 0.5)",
              color: "#fca5a5",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            ⚠️ SYSTEM DESIGN CHALLENGE
          </div>
          <h1
            style={{
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.25,
              color: RAG_THEME.textWhite,
              margin: 0,
              textShadow: "0 0 30px rgba(0, 240, 255, 0.4)",
            }}
          >
            500 Page PDF <span style={{ color: RAG_THEME.cyan }}>→ 3 Sec</span>
            <br />
            Mein Accurate Answer?
          </h1>
        </div>

        {/* Dynamic Interactive Stage (Center) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 920,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          {/* Phase 1 & 2: 3D PDF Document Deck */}
          <div
            style={{
              position: "absolute",
              top: phase2 > 0 ? interpolate(phase2, [0, 1], [180, 40]) : 180,
              transform: `translateY(${docFloatY}px) rotateX(${docTiltX}deg) rotateY(${docTiltY}deg) scale(${
                phase2 > 0 ? interpolate(phase2, [0, 1], [1, 0.75]) : 1
              })`,
              transition: "transform 0.2s ease-out",
              opacity: phase1,
            }}
          >
            {/* Multiple PDF Stack Layers */}
            {[4, 3, 2, 1, 0].map((layerIndex) => {
              const offset = layerIndex * 12;
              return (
                <div
                  key={layerIndex}
                  style={{
                    position: layerIndex === 0 ? "relative" : "absolute",
                    top: offset,
                    left: offset,
                    width: 440,
                    height: 540,
                    borderRadius: 24,
                    background:
                      layerIndex === 0
                        ? "linear-gradient(145deg, #1e293b, #0f172a)"
                        : "rgba(30, 41, 59, 0.8)",
                    border: "2px solid rgba(56, 189, 248, 0.4)",
                    boxShadow:
                      layerIndex === 0
                        ? "0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 240, 255, 0.25)"
                        : "none",
                    padding: 32,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  {layerIndex === 0 && (
                    <>
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: 24,
                          }}
                        >
                          <span
                            style={{
                              background: "#ef4444",
                              color: "#fff",
                              padding: "4px 12px",
                              borderRadius: 8,
                              fontSize: 16,
                              fontWeight: 900,
                            }}
                          >
                            PDF
                          </span>
                          <span
                            style={{
                              color: RAG_THEME.cyan,
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            500 PAGES
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 24,
                            fontWeight: 800,
                            color: RAG_THEME.textWhite,
                            marginBottom: 8,
                          }}
                        >
                          Company Policy Manual.pdf
                        </div>
                        <div
                          style={{
                            fontSize: 15,
                            color: RAG_THEME.textMuted,
                            lineHeight: 1.6,
                          }}
                        >
                          2,50,000+ Words • 600+ Clauses • Legal Regulations
                        </div>
                      </div>

                      {/* Mock text lines inside PDF */}
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <div style={{ height: 8, width: "90%", background: "rgba(255,255,255,0.15)", borderRadius: 4 }} />
                        <div style={{ height: 8, width: "100%", background: "rgba(255,255,255,0.12)", borderRadius: 4 }} />
                        <div style={{ height: 8, width: "75%", background: "rgba(255,255,255,0.1)", borderRadius: 4 }} />
                        <div style={{ height: 8, width: "85%", background: "rgba(0,240,255,0.4)", borderRadius: 4 }} />
                      </div>

                      <div
                        style={{
                          padding: "12px 18px",
                          borderRadius: 12,
                          background: "rgba(239, 68, 68, 0.15)",
                          border: "1px solid rgba(239, 68, 68, 0.4)",
                          color: "#fca5a5",
                          fontSize: 15,
                          fontWeight: 700,
                          textAlign: "center",
                        }}
                      >
                        ❌ Cannot fit into regular LLM Prompt!
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Phase 2: ChatGPT Question & Fail Box */}
          {phase2 > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 80,
                width: 580,
                padding: 24,
                borderRadius: 22,
                background: "rgba(15, 23, 42, 0.92)",
                backdropFilter: "blur(20px)",
                border: "2px solid rgba(239, 68, 68, 0.6)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(239, 68, 68, 0.3)",
                opacity: phase2,
                transform: `translateY(${interpolate(phase2, [0, 1], [40, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#10b981",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    color: "#fff",
                    fontSize: 16,
                  }}
                >
                  Q
                </div>
                <div style={{ fontSize: 18, color: RAG_THEME.textWhite, fontWeight: 700 }}>
                  "Resign ke baad kitne din notice period dena hoga?"
                </div>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 14,
                  background: "rgba(239, 68, 68, 0.12)",
                  border: "1px dashed rgba(239, 68, 68, 0.5)",
                  color: "#fecaca",
                  fontSize: 16,
                  lineHeight: 1.5,
                }}
              >
                ⚠️ <strong>Naive Approach Problem:</strong> Pure 500 pages LLM ko bhejoge toh token cost massive hogi, speed slow hogi, aur answer hallucinate hoga!
              </div>
            </div>
          )}

          {/* Phase 3: The Golden Question -> Enter RAG */}
          {phase3 > 0 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(3, 7, 18, 0.95)",
                backdropFilter: "blur(24px)",
                borderRadius: 30,
                border: "2px solid rgba(0, 240, 255, 0.6)",
                boxShadow: "0 0 60px rgba(0, 240, 255, 0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 40,
                textAlign: "center",
                opacity: phase3,
                transform: `scale(${interpolate(phase3, [0, 1], [0.92, 1])})`,
                zIndex: 30,
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: RAG_THEME.amber,
                  letterSpacing: 2,
                  marginBottom: 16,
                }}
              >
                THE CORE QUESTION
              </div>
              <h2
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 1.3,
                  color: RAG_THEME.textWhite,
                  marginBottom: 32,
                }}
              >
                500 Pages (~600 Chunks) mein se woh{" "}
                <span style={{ color: RAG_THEME.cyan, textDecoration: "underline" }}>
                  EXACT 5 relevant chunks
                </span>{" "}
                kaise dhoondhe?
              </h2>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "18px 36px",
                  borderRadius: 20,
                  background: "linear-gradient(135deg, rgba(0, 240, 255, 0.25), rgba(59, 130, 246, 0.25))",
                  border: "2px solid #00f0ff",
                  boxShadow: "0 0 40px rgba(0, 240, 255, 0.5)",
                }}
              >
                <span style={{ fontSize: 32 }}>⚡</span>
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    letterSpacing: 2,
                    color: RAG_THEME.textWhite,
                  }}
                >
                  ENTER: <span style={{ color: RAG_THEME.cyan }}>RAG PIPELINE</span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            fontSize: 18,
            color: RAG_THEME.textMuted,
            letterSpacing: 1.5,
            fontWeight: 600,
            marginBottom: 20,
          }}
        >
          STEP-BY-STEP PRODUCTION ARCHITECTURE
        </div>
      </div>

      <FooterBrand />
    </AbsoluteFill>
  );
};
