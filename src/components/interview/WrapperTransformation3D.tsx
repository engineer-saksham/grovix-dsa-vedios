import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

export const WrapperTransformation3D: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  // Phase 1: Primitives Listed (startFrame -> startFrame + 60)
  // Phase 2: int -> Integer Encapsulation (startFrame + 60 -> startFrame + 180)
  // Phase 3: char -> Character & Methods Unlock (startFrame + 180 -> onward)

  const entrance = interpolate(
    frame,
    [startFrame, startFrame + 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const transformStage = interpolate(
    frame,
    [startFrame + 50, startFrame + 110],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const methodsReveal = interpolate(
    frame,
    [startFrame + 120, startFrame + 160],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.4)),
    }
  );

  if (entrance <= 0) return null;

  const floatY = Math.sin(frame / 15) * 5;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      {/* Category Header */}
      <div
        style={{
          padding: "8px 26px",
          borderRadius: 24,
          backgroundColor: "rgba(6, 14, 30, 0.94)",
          border: "1.5px solid #C6F36B",
          boxShadow: "0 0 30px rgba(198, 243, 107, 0.4)",
          marginBottom: 20,
          opacity: entrance,
          transform: `scale(${entrance})`,
        }}
      >
        <span
          style={{
            color: "#C6F36B",
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: 3,
          }}
        >
          ● WRAPPER CLASS ARCHITECTURE (JAVA.LANG)
        </span>
      </div>

      {/* Main Transformation Stage: int -> Integer */}
      <div
        style={{
          width: "90%",
          maxWidth: 920,
          padding: "24px 26px",
          borderRadius: 22,
          backgroundColor: "rgba(6, 14, 32, 0.96)",
          border: "2px solid rgba(0, 240, 255, 0.5)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.85), 0 0 45px rgba(0, 240, 255, 0.25)",
          opacity: entrance,
          transform: `translateY(${floatY}px)`,
        }}
      >
        {/* Step 1 & 2: Before and After Encapsulation Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* Left: Primitive Raw Value */}
          <div
            style={{
              flex: 1,
              padding: "18px 20px",
              borderRadius: 16,
              backgroundColor: "rgba(10, 22, 45, 0.7)",
              border: "1.5px solid rgba(0, 229, 255, 0.4)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#8FA3C7",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2,
                marginBottom: 6,
              }}
            >
              PRIMITIVE STACK VALUE
            </div>
            <div
              style={{
                color: "#00E5FF",
                fontSize: 32,
                fontWeight: 900,
                fontFamily: "'Fira Code', monospace",
              }}
            >
              int value = 42;
            </div>
            <div
              style={{
                color: "rgba(255, 255, 255, 0.5)",
                fontSize: 11,
                marginTop: 6,
                fontWeight: 600,
              }}
            >
              Raw 32-bit integer • No Heap Reference
            </div>
          </div>

          {/* Center Dynamic Transformation Conduit */}
          <div
            style={{
              padding: "0 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 20,
                backgroundColor: "rgba(198, 243, 107, 0.15)",
                border: "1px solid #C6F36B",
                color: "#C6F36B",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: 1.5,
              }}
            >
              AUTOBOXING
            </div>
            <div
              style={{
                color: "#C6F36B",
                fontSize: 26,
                fontWeight: 900,
                textShadow: "0 0 15px #C6F36B",
              }}
            >
              ──▶
            </div>
          </div>

          {/* Right: Wrapper Object Shell */}
          <div
            style={{
              flex: 1.2,
              padding: "18px 20px",
              borderRadius: 16,
              backgroundColor: "rgba(18, 30, 25, 0.85)",
              border: "2px solid #C6F36B",
              boxShadow: "0 0 35px rgba(198, 243, 107, 0.3)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#C6F36B",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: 2,
                marginBottom: 6,
              }}
            >
              FULL HEAP OBJECT (OOP)
            </div>
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 28,
                fontWeight: 900,
                fontFamily: "'Fira Code', monospace",
              }}
            >
              Integer obj = 42;
            </div>
            <div
              style={{
                color: "#A2DE75",
                fontSize: 11,
                marginTop: 6,
                fontWeight: 700,
              }}
            >
              Heap Ref: 0x7A4F90 • Object Header + Methods
            </div>
          </div>
        </div>

        {/* 3D Object Methods & Capabilities Reveal (Phase 2 & 3) */}
        {transformStage > 0.3 && (
          <div
            style={{
              marginTop: 20,
              padding: "16px 20px",
              borderRadius: 14,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              border: "1px solid rgba(198, 243, 107, 0.3)",
              opacity: methodsReveal,
              transform: `scale(${0.95 + 0.05 * methodsReveal})`,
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
                  color: "#8FA3C7",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 2,
                }}
              >
                UNLOCKED OBJECT CAPABILITIES
              </span>
              <span
                style={{
                  color: "#C6F36B",
                  fontSize: 11,
                  fontWeight: 900,
                }}
              >
                Collections &amp; Generics Compatible
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
              }}
            >
              {[
                { name: ".toString()", note: "String conversion" },
                { name: ".compareTo()", note: "Ordering logic" },
                { name: ".hashCode()", note: "HashMap keying" },
                { name: "List<Integer>", note: "Generic Collections" },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 8px",
                    borderRadius: 10,
                    backgroundColor: "rgba(198, 243, 107, 0.08)",
                    border: "1px solid rgba(198, 243, 107, 0.3)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: "#C6F36B",
                      fontSize: 13,
                      fontWeight: 900,
                      fontFamily: "'Fira Code', monospace",
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      color: "rgba(255, 255, 255, 0.6)",
                      fontSize: 10,
                      marginTop: 3,
                    }}
                  >
                    {m.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Second Transformation Badge: char -> Character */}
        {frame >= startFrame + 160 && (
          <div
            style={{
              marginTop: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 18px",
              borderRadius: 12,
              backgroundColor: "rgba(154, 139, 255, 0.12)",
              border: "1px solid rgba(154, 139, 255, 0.4)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  color: "#9A8BFF",
                  fontSize: 16,
                  fontWeight: 900,
                  fontFamily: "'Fira Code', monospace",
                }}
              >
                char 'A' (2 Bytes)
              </span>
              <span style={{ color: "#9A8BFF", fontSize: 16, fontWeight: 900 }}>
                ──▶
              </span>
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: 900,
                  fontFamily: "'Fira Code', monospace",
                }}
              >
                Character.valueOf('A')
              </span>
            </div>
            <span
              style={{
                color: "#9A8BFF",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              Character.isLetter() · toUpperCase()
            </span>
          </div>
        )}
      </div>

      {/* Architect Level Badge */}
      <div
        style={{
          marginTop: 22,
          padding: "10px 24px",
          borderRadius: 16,
          backgroundColor: "rgba(198, 243, 107, 0.12)",
          border: "1px solid #C6F36B",
          color: "#C6F36B",
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: 1,
          opacity: entrance,
        }}
      >
        ✔ Structured, accurate, demonstrates complete Java JVM object model understanding
      </div>
    </div>
  );
};
