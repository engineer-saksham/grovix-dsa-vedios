import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { Avatar } from "../components/Avatar";
import {
  ASYNC_AWAIT_INTERVIEW_SECTIONS,
  COLORS,
} from "../data/asyncAwaitInterviewData";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "700", "800"],
  subsets: ["latin"],
});

export const GrovixAsyncAwaitInterview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth entrance: All sections fade in together cleanly in first 0.4s (12 frames)
  const masterIntro = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Conversation screen transition out around 13.5s (frame 405 to 425)
  const contentFade = interpolate(frame, [405, 425], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contentOpacity = masterIntro * contentFade;

  // Outro screen entrance from frame 420 to 540
  const outroOpacity = interpolate(frame, [420, 445], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroScale = spring({
    frame: frame - 420,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Subtle breathing glow for keyword highlights
  const glow = 0.5 + 0.5 * Math.sin(frame / 20);

  // Vertical layout anchor points (perfect balance for 4 dialogue sections)
  const SECTION_Y_COORDS = [290, 480, 680, 1180];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        width: 1080,
        height: 1920,
        overflow: "hidden",
        fontFamily,
      }}
    >
      {/* 1. ALL 4 CONVERSATION SECTIONS + HEADER & FOOTER (Frames 0 - 425) */}
      <AbsoluteFill style={{ opacity: contentOpacity }}>
        {/* TOP BRAND HEADER */}
        <div
          style={{
            position: "absolute",
            top: 150,
            left: 75,
            right: 65,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.green,
              letterSpacing: 0.5,
            }}
          >
            #GrovixTech
          </div>
          <div
            style={{
              textAlign: "right",
              fontSize: 22,
              fontWeight: 500,
              color: "#9A9A9A",
              lineHeight: "32px",
            }}
          >
            <div>Interview Time.</div>
            <div>Keep Learning.</div>
          </div>
        </div>

        {/* 4 CONVERSATION SECTIONS */}
        {ASYNC_AWAIT_INTERVIEW_SECTIONS.map((sec, idx) => {
          const topY = SECTION_Y_COORDS[idx];

          return (
            <div
              key={sec.id}
              style={{
                position: "absolute",
                top: topY,
                left: 75,
                right: 65,
              }}
            >
              {/* Left Character Avatar Icon */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                }}
              >
                <Avatar speaker={sec.speaker} size={68} />
              </div>

              {/* Right Text Content */}
              <div
                style={{
                  marginLeft: 95,
                }}
              >
                {/* Character Label (Interviewer:, Candidate 1:, Candidate 2:) */}
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 500,
                    color: COLORS.label,
                    marginBottom: 12,
                    letterSpacing: 0.5,
                  }}
                >
                  {sec.label}
                </div>

                {/* Complete Multi-line Text Content with Keyword Highlighting */}
                <div
                  style={{
                    fontSize: 32,
                    lineHeight: "52px",
                    color: COLORS.text,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {sec.lines.map((line, lineIdx) => (
                    <div
                      key={lineIdx}
                      style={{
                        marginTop: line.paragraphGap ? 18 : 0,
                      }}
                    >
                      {line.segments.map((seg, segIdx) => {
                        const isHighlighted = !!seg.color;
                        const shadow = isHighlighted
                          ? `0 0 ${8 * glow}px ${seg.color}66`
                          : "none";

                        return (
                          <span
                            key={segIdx}
                            style={{
                              color: seg.color || COLORS.text,
                              fontWeight: isHighlighted ? 700 : 500,
                              textShadow: shadow,
                            }}
                          >
                            {seg.text}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        {/* SECTION 5: GROVIX BRANDING FOOTER */}
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 0,
            right: 0,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            <span style={{ color: COLORS.brandingBraces }}>{"{ "}</span>
            <span style={{ color: COLORS.brandingText }}>@grovix.tech</span>
            <span style={{ color: COLORS.brandingBraces }}>{" }"}</span>
          </span>
        </div>
      </AbsoluteFill>

      {/* 2. END OUTRO CARD: Official Grovix Logo · Follow grovix.tech · Your Growth Our Vision (Frames 420 - 540) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: outroOpacity,
          transform: `scale(${Math.max(0, outroScale)})`,
          pointerEvents: "none",
        }}
      >
        {/* Official Grovix Logo Emblem */}
        <div
          style={{
            width: 320,
            height: 320,
            borderRadius: "50%",
            overflow: "hidden",
            marginBottom: 44,
            boxShadow: `0 0 80px rgba(245, 158, 66, 0.3), 0 0 60px rgba(168, 85, 247, 0.3), 0 0 40px rgba(32, 197, 216, 0.25)`,
          }}
        >
          <Img
            src={staticFile("brand/grovix-logo.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Follow grovix.tech */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: 1.5,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Follow{" "}
          <span
            style={{
              color: COLORS.green,
              textShadow: `0 0 20px ${COLORS.green}88`,
            }}
          >
            grovix.tech
          </span>
        </div>

        {/* Tagline: YOUR GROWTH, OUR VISION */}
        <div
          style={{
            fontSize: 26,
            fontWeight: 600,
            color: "#A0AEC0",
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 52,
            textAlign: "center",
          }}
        >
          Your Growth, Our Vision
        </div>

        {/* Follow CTA Button */}
        <div
          style={{
            background: COLORS.green,
            color: "#000000",
            padding: "18px 52px",
            borderRadius: 50,
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 2.5,
            boxShadow: `0 10px 40px ${COLORS.green}77`,
          }}
        >
          + FOLLOW
        </div>
      </div>
    </AbsoluteFill>
  );
};
