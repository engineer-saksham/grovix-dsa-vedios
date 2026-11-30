import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS } from "../../brand/theme";

type Props = {
  speaker?: "INTERVIEWER" | "CANDIDATE 1" | "CANDIDATE 2" | "VERDICT";
  subtitleText?: string;
  showQuestionCard?: boolean;
};

export const InterviewHUD: React.FC<Props> = ({
  speaker = "INTERVIEWER",
  subtitleText,
  showQuestionCard = false,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionCardSlide = interpolate(frame, [10, 35], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const speakerConfig = {
    INTERVIEWER: {
      title: "TECH LEAD / INTERVIEWER",
      role: "System Design & Core Java Panel",
      color: "#00E5FF",
    },
    "CANDIDATE 1": {
      title: "CANDIDATE 01",
      role: "Quick Answer · Basic Level",
      color: "#FF8E8E",
    },
    "CANDIDATE 2": {
      title: "CANDIDATE 02",
      role: "Architect Answer · In-Depth Level",
      color: "#C6F36B",
    },
    VERDICT: {
      title: "EVALUATION VERDICT",
      role: "Grovix Performance Benchmark",
      color: "#FFAA70",
    },
  }[speaker];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        opacity: fadeIn,
        zIndex: 80,
      }}
    >
      {/* 1. TOP HEADER BRAND BAR */}
      <div
        style={{
          position: "absolute",
          top: 65,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Series Badge */}
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 30,
            backgroundColor: "rgba(6, 14, 32, 0.92)",
            border: `1.5px solid ${COLORS.cyan}`,
            boxShadow: `0 0 25px ${COLORS.cyan}40`,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#C6F36B",
              boxShadow: "0 0 8px #C6F36B",
            }}
          />
          <span
            style={{
              color: "#f2f7ff",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: 2.5,
            }}
          >
            GROVIX INTERVIEW SERIES
          </span>
          <span
            style={{
              color: COLORS.cyan,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            EP. 01
          </span>
        </div>

        {/* Dynamic Speaker Nameplate */}
        <div
          style={{
            padding: "8px 18px",
            borderRadius: 20,
            backgroundColor: "rgba(6, 14, 32, 0.9)",
            border: `1px solid ${speakerConfig.color}`,
            boxShadow: `0 0 20px ${speakerConfig.color}35`,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          <span
            style={{
              color: speakerConfig.color,
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            {speakerConfig.title}
          </span>
          <span
            style={{
              color: "rgba(255, 255, 255, 0.6)",
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            {speakerConfig.role}
          </span>
        </div>
      </div>

      {/* 2. ELEGANT 3D QUESTION BANNER (When Asked in Scene 1) */}
      {showQuestionCard && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 60,
            right: 60,
            padding: "26px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(6, 14, 32, 0.95)",
            border: `2px solid ${COLORS.cyan}`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.85), 0 0 45px ${COLORS.cyan}40`,
            transform: `translateY(${questionCardSlide}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#C6F36B",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: 4,
              marginBottom: 12,
            }}
          >
            CORE JAVA INTERVIEW QUESTION
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1,
              lineHeight: 1.3,
              textShadow: `0 0 35px ${COLORS.cyan}60`,
            }}
          >
            "Why is Java not 100% Object-Oriented?"
          </div>
        </div>
      )}

      {/* 3. REELS HIGH-IMPACT DIALOGUE SUBTITLES (Bottom) */}
      {subtitleText && (
        <div
          style={{
            position: "absolute",
            bottom: 110,
            left: 50,
            right: 50,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "18px 28px",
              borderRadius: 20,
              backgroundColor: "rgba(4, 10, 24, 0.96)",
              border: `1.5px solid ${speakerConfig.color}`,
              boxShadow: `0 15px 45px rgba(0,0,0,0.8), 0 0 30px ${speakerConfig.color}35`,
              maxWidth: "92%",
              textAlign: "center",
            }}
          >
            <span
              style={{
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 800,
                lineHeight: 1.4,
                letterSpacing: 0.5,
              }}
            >
              "{subtitleText}"
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

