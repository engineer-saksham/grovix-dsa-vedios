
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

type LevelHeaderProps = {
  level?: string;
  title?: string;
  subtitle?: string;
  episode?: string;
  progress?: number;
};

const LevelHeader: React.FC<LevelHeaderProps> = ({
  level = "LEVEL 01",
  title = "INTEGER CACHE TRAP",
  subtitle = "Same value. Different references.",
  episode = "01",
  progress = 35,
}) => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slide = interpolate(frame, [0, 20], [35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barWidth = interpolate(
    frame,
    [8, 35],
    [0, progress],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        padding: "76px 70px",
        opacity: entrance,
        transform: `translateY(${slide}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: 35,
            fontWeight: 900,
            letterSpacing: 1.5,
            color: "#F5F3EB",
          }}
        >
          GROVIX
          <span style={{ color: "#C6F36B" }}>.</span>
        </div>

        <div
          style={{
            color: "#C6F36B",
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          JAVA / EP {episode}
        </div>
      </div>

      <div
        style={{
          marginTop: 65,
          height: 1,
          backgroundColor: "rgba(245,243,235,0.15)",
        }}
      />

      <div style={{ marginTop: 45 }}>
        <div
          style={{
            color: "#C6F36B",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: 4,
          }}
        >
          {level}
        </div>

        <div
          style={{
            marginTop: 15,
            fontSize: 51,
            lineHeight: 1.15,
            fontWeight: 900,
            letterSpacing: -1.5,
            color: "#F5F3EB",
            fontFamily: "Arial, sans-serif",
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: 17,
            fontSize: 23,
            color: "#A5AFB8",
            letterSpacing: 0.5,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div style={{ marginTop: 38 }}>
        <div
          style={{
            height: 6,
            borderRadius: 10,
            overflow: "hidden",
            backgroundColor: "#303B43",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${barWidth}%`,
              backgroundColor: "#C6F36B",
              borderRadius: 10,
              boxShadow: "0 0 15px rgba(198,243,107,0.4)",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 13,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          <span style={{ color: "#87919B" }}>
            CHALLENGE PROGRESS
          </span>
          <span style={{ color: "#C6F36B" }}>
            {Math.round(barWidth)}%
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default LevelHeader;
