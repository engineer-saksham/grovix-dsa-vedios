import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type QuizPanelProps = {
  question?: string;
  options?: string[];
  correctAnswer?: number;
  revealFrame?: number;
  startFrame?: number;
  showCodeSnippet?: boolean;
  optionDelays?: number[];
  countdownDurationSec?: number;
};

export const QuizPanel: React.FC<QuizPanelProps> = ({
  question = "What will these 3 comparisons print?",
  options = ["true, true, true", "true, false, true", "false, false, true"],
  correctAnswer = 1,
  revealFrame = 9999,
  startFrame = 0,
  showCodeSnippet = true,
  optionDelays = [120, 195, 250],
  countdownDurationSec = 11,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;
  const isRevealed = frame >= revealFrame;

  const intro = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const secondsLeft = Math.max(
    0,
    countdownDurationSec - Math.floor(Math.max(0, localFrame - 20) / fps)
  );

  const codeSnippet = [
    { num: "1", target: "a == b", color: "#C6F36B" },
    { num: "2", target: "x == y", color: "#FFAA70" },
    { num: "3", target: "x.equals(y)", color: "#9A8BFF" },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 48,
        opacity: intro,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          padding: 34,
          borderRadius: 28,
          background: "rgba(24, 34, 43, 0.96)",
          border: "1px solid rgba(198, 243, 107, 0.35)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.4), 0 0 40px rgba(198, 243, 107, 0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              color: "#C6F36B",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            INTERVIEW CHALLENGE / QUIZ
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: isRevealed ? "rgba(198, 243, 107, 0.18)" : "rgba(255, 170, 112, 0.18)",
              padding: "6px 16px",
              borderRadius: 20,
              border: `1px solid ${isRevealed ? "#C6F36B" : "#FFAA70"}`,
            }}
          >
            <span
              style={{
                color: isRevealed ? "#C6F36B" : "#FFAA70",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {isRevealed ? "ANSWER REVEALED" : `⏱ ${secondsLeft}s`}
            </span>
          </div>
        </div>

        <div
          style={{
            color: "#F5F3EB",
            fontSize: 40,
            fontWeight: 850,
            lineHeight: 1.22,
            marginBottom: 24,
          }}
        >
          {question}
        </div>

        {/* Code comparisons preview box */}
        {showCodeSnippet && (
          <div
            style={{
              marginBottom: 24,
              padding: "18px 22px",
              backgroundColor: "#151B22",
              borderRadius: 16,
              border: "1px solid rgba(245,243,235,0.12)",
              fontFamily: "Consolas, monospace",
            }}
          >
            <div
              style={{
                color: "#87919B",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 1.5,
                marginBottom: 10,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              3 TARGET COMPARISONS:
            </div>
            {codeSnippet.map((item) => (
              <div
                key={item.num}
                style={{
                  color: "#F5F3EB",
                  fontSize: 22,
                  lineHeight: "34px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ color: "#65717D", width: 22 }}>{item.num}.</span>
                <span>
                  <span style={{ color: "#9A8BFF" }}>System</span>
                  <span style={{ color: "#F5F3EB" }}>.out.println(</span>
                  <span style={{ color: item.color, fontWeight: 700 }}>{item.target}</span>
                  <span style={{ color: "#F5F3EB" }}>);</span>
                </span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {options.map((option, index) => {
            const selected = index === correctAnswer && isRevealed;
            const delay = optionDelays[index] !== undefined ? optionDelays[index] : (18 + index * 10);

            const optionOpacity = interpolate(
              localFrame,
              [delay, delay + 12],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "20px 24px",
                  borderRadius: 16,
                  background: selected
                    ? "rgba(198, 243, 107, 0.18)"
                    : "rgba(255,255,255,0.045)",
                  border: selected
                    ? "2px solid #C6F36B"
                    : "1px solid rgba(255,255,255,0.12)",
                  opacity: optionOpacity,
                  transform: `translateX(${(1 - optionOpacity) * 35}px)`,
                  boxShadow: selected ? "0 0 25px rgba(198,243,107,0.2)" : "none",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 12,
                    background: selected ? "#C6F36B" : "#303C47",
                    color: selected ? "#111820" : "#F5F3EB",
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  {String.fromCharCode(65 + index)}
                </div>

                <div
                  style={{
                    flex: 1,
                    color: selected ? "#C6F36B" : "#F5F3EB",
                    fontSize: 26,
                    fontWeight: 650,
                  }}
                >
                  {option}
                </div>

                {selected && (
                  <div
                    style={{
                      color: "#C6F36B",
                      fontSize: 22,
                      fontWeight: 900,
                      letterSpacing: 1,
                    }}
                  >
                    ✓ CORRECT
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            height: 7,
            borderRadius: 10,
            background: "rgba(255,255,255,0.1)",
            marginTop: 26,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${isRevealed ? 100 : Math.min(100, (localFrame / (countdownDurationSec * fps)) * 100)}%`,
              background: "#C6F36B",
              borderRadius: 10,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 15,
            display: "flex",
            justifyContent: "space-between",
            color: "#87919B",
            fontSize: 18,
            letterSpacing: 1,
          }}
        >
          <span>LOCK IN YOUR PREDICTION</span>
          <span style={{ color: "#FFAA70", fontWeight: 700 }}>THINK CAREFULLY!</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
