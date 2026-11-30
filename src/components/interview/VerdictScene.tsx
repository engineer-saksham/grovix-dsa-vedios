import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, staticFile, Img } from "remotion";
import { COLORS } from "../../brand/theme";

export const VerdictScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage 1: Comparison reveal (frames 0 to 120)
  // Stage 2: "SAME QUESTION. DIFFERENT IMPACT." (frames 30 to 140)
  // Stage 3: GROVIX.TECH outro (frames 140 to 240)

  const verdictTitleFade = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroFade = interpolate(frame, [140, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const thinkFade = interpolate(frame, [155, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const commFade = interpolate(frame, [175, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const succeedFade = interpolate(frame, [195, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* PART 1: DUAL CANDIDATE COMPARISON & IMPACT (frames 0 to 145) */}
      {frame < 145 && (
        <AbsoluteFill>
          {/* Background Dual Verdict Film Still */}
          <Img
            src={staticFile("interview/interview_dual_verdict.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {/* Cinematic dark glass gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.7) 0%, rgba(2,4,10,0.3) 30%, rgba(2,4,10,0.85) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: 150,
              paddingLeft: 40,
              paddingRight: 40,
              zIndex: 30,
            }}
          >
            {/* Dual Candidate Status Cards */}
            <div
              style={{
                display: "flex",
                width: "100%",
                gap: 20,
                marginBottom: 35,
              }}
            >
              {/* Candidate 1 Card */}
              <div
                style={{
                  flex: 1,
                  padding: "20px 18px",
                  borderRadius: 18,
                  backgroundColor: "rgba(18, 12, 16, 0.94)",
                  border: "2px solid #FF5577",
                  boxShadow: "0 0 35px rgba(255, 85, 119, 0.4)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#FF8E8E",
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: 2,
                    marginBottom: 6,
                  }}
                >
                  CANDIDATE 01
                </div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: 20,
                    fontWeight: 900,
                    marginBottom: 8,
                  }}
                >
                  BASIC ANSWER
                </div>
                <div
                  style={{
                    color: "#FF809B",
                    fontSize: 12,
                    fontWeight: 600,
                    lineHeight: 1.4,
                  }}
                >
                  "Supports primitive types"
                </div>
                <div
                  style={{
                    marginTop: 10,
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255, 85, 119, 0.2)",
                    color: "#FF8E8E",
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  Incomplete
                </div>
              </div>

              {/* Candidate 2 Card */}
              <div
                style={{
                  flex: 1,
                  padding: "20px 18px",
                  borderRadius: 18,
                  backgroundColor: "rgba(12, 24, 20, 0.94)",
                  border: "2.5px solid #C6F36B",
                  boxShadow: "0 0 45px rgba(198, 243, 107, 0.45)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#C6F36B",
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: 2,
                    marginBottom: 6,
                  }}
                >
                  CANDIDATE 02
                </div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: 20,
                    fontWeight: 900,
                    marginBottom: 8,
                  }}
                >
                  ARCHITECT ANSWER
                </div>
                <div
                  style={{
                    color: "#A2DE75",
                    fontSize: 12,
                    fontWeight: 600,
                    lineHeight: 1.4,
                  }}
                >
                  "Primitives + Wrappers"
                </div>
                <div
                  style={{
                    marginTop: 10,
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: 12,
                    backgroundColor: "rgba(198, 243, 107, 0.2)",
                    color: "#C6F36B",
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  Approved ✔
                </div>
              </div>
            </div>

            {/* High-Impact 3D Typography: SAME QUESTION. DIFFERENT IMPACT. */}
            <div
              style={{
                textAlign: "center",
                opacity: verdictTitleFade,
                transform: `scale(${0.92 + 0.08 * verdictTitleFade})`,
              }}
            >
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#A0B5D8",
                  letterSpacing: 4,
                }}
              >
                SAME QUESTION.
              </div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 3,
                  marginTop: 4,
                  textShadow: `0 0 40px ${COLORS.cyan}`,
                }}
              >
                DIFFERENT IMPACT.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PART 2: GROVIX BRAND OUTRO (frames 140 to 240) */}
      {frame >= 140 && (
        <AbsoluteFill
          style={{
            opacity: outroFade,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#02040a",
            background: `radial-gradient(circle at 50% 50%, ${COLORS.blue}25 0%, #02040a 80%)`,
          }}
        >
          <div style={{ textAlign: "center", zIndex: 20 }}>
            <div
              style={{
                color: "#8FA3C7",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 8,
                marginBottom: 24,
              }}
            >
              GROVIX INFOTECH
            </div>

            {/* Glowing 3D Neon Badge: GROVIX.TECH */}
            <div
              style={{
                padding: "26px 54px",
                borderRadius: 24,
                backgroundColor: "rgba(6, 14, 32, 0.95)",
                border: "2.5px solid #C6F36B",
                boxShadow:
                  "0 0 70px rgba(198, 243, 107, 0.45), inset 0 0 25px rgba(198, 243, 107, 0.2)",
                display: "inline-block",
                marginBottom: 45,
              }}
            >
              <span
                style={{
                  color: "#C6F36B",
                  fontSize: 66,
                  fontWeight: 900,
                  letterSpacing: 5,
                  textShadow: "0 0 25px rgba(198, 243, 107, 0.8)",
                }}
              >
                GROVIX.TECH
              </span>
            </div>

            {/* Think. Communicate. Succeed. */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 28,
                fontSize: 38,
                fontWeight: 900,
                letterSpacing: 2,
              }}
            >
              <span style={{ color: "#9A8BFF", opacity: thinkFade }}>
                Think.
              </span>
              <span style={{ color: "#FFAA70", opacity: commFade }}>
                Communicate.
              </span>
              <span style={{ color: "#C6F36B", opacity: succeedFade }}>
                Succeed.
              </span>
            </div>

            <div
              style={{
                color: "#8FA3C7",
                fontSize: 20,
                marginTop: 44,
                letterSpacing: 2,
                fontWeight: 600,
              }}
            >
              Java Engineering &amp; High-Impact Technical Interviews
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
