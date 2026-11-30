import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/RozhaOne";
import { GARIMA_DEEKSHA_SUBTITLES, SubtitleCue } from "../../data/garimaDeekshaData";

const { fontFamily } = loadFont();

export const DeekshaSubtitles: React.FC = () => {
  const frame = useCurrentFrame();

  // Find active cue
  const activeCue: SubtitleCue | undefined = GARIMA_DEEKSHA_SUBTITLES.find(
    (c) => frame >= c.startFrame && frame < c.endFrame
  );

  if (!activeCue) {
    return null;
  }

  // Animation for active cue: smooth fade and subtle float up
  const progress = frame - activeCue.startFrame;
  const duration = activeCue.endFrame - activeCue.startFrame;

  const fadeIn = interpolate(progress, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(progress, [duration - 8, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(progress, [0, 10], [15, 0], {
    extrapolateRight: "clamp",
  });

  // Highlight word replacement
  const text = activeCue.hindi;
  const highlight = activeCue.highlight;

  let content: React.ReactNode = text;
  if (highlight && text.includes(highlight)) {
    const parts = text.split(highlight);
    content = (
      <>
        {parts[0]}
        <span
          style={{
            color: "#FFE270",
            textShadow: "0 0 25px rgba(255, 215, 0, 0.9), 0 0 45px rgba(255, 170, 0, 0.7)",
            fontWeight: 800,
          }}
        >
          {highlight}
        </span>
        {parts.slice(1).join(highlight)}
      </>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: "160px",
        left: "50px",
        right: "50px",
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "linear-gradient(180deg, rgba(15, 10, 5, 0.75) 0%, rgba(30, 15, 5, 0.88) 100%)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1.5px solid rgba(255, 215, 0, 0.4)",
          borderRadius: "32px",
          padding: "24px 38px",
          textAlign: "center",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
          maxWidth: "920px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily,
            fontSize: "44px",
            lineHeight: "1.35",
            color: "#FFFFFF",
            letterSpacing: "0.5px",
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          {content}
        </p>
      </div>
    </div>
  );
};
