import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

type OutputRevealProps = {
  startFrame?: number;
  row1Frame?: number;
  row2Frame?: number;
  row3Frame?: number;
  noteFrame?: number;
};

export const OutputReveal: React.FC<OutputRevealProps> = ({
  startFrame = 0,
  row1Frame = 86,
  row2Frame = 195,
  row3Frame = 300,
  noteFrame = 470,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const fadeIn = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bannerScale = interpolate(localFrame, [0, 15], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showFirst = localFrame >= row1Frame;
  const showSecond = localFrame >= row2Frame;
  const showThird = localFrame >= row3Frame;
  const showNote = localFrame >= noteFrame;

  const rows = [
    {
      code: "a == b",
      result: "true",
      resultColor: "#C6F36B",
      explanation: "Pehle comparison mein dono references same cached object ko point karte hain.",
      badge: "SAME CACHED REFERENCE",
      triggerFrame: row1Frame,
      visible: showFirst,
    },
    {
      code: "x == y",
      result: "false*",
      resultColor: "#FFAA70",
      explanation: "Doosre mein, typical JVM par references different ho sakte hain (alag heap objects).",
      badge: "DIFFERENT HEAP OBJECTS",
      triggerFrame: row2Frame,
      visible: showSecond,
    },
    {
      code: "x.equals(y)",
      result: "true",
      resultColor: "#C6F36B",
      explanation: "equals() method values compare karta hai, references nahi. Isiliye third result true hai.",
      badge: "VALUE EQUALITY (128 == 128)",
      triggerFrame: row3Frame,
      visible: showThird,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 50,
        opacity: fadeIn,
      }}
    >
      <div style={{ width: "100%" }}>
        {/* Reveal Announcement Banner - Sync with: "Correct answer hai: true, false, true" */}
        <div
          style={{
            padding: "20px 28px",
            borderRadius: 20,
            background: "linear-gradient(135deg, rgba(198, 243, 107, 0.22) 0%, rgba(27, 35, 45, 0.95) 100%)",
            border: "2px solid #C6F36B",
            boxShadow: "0 0 40px rgba(198, 243, 107, 0.25)",
            marginBottom: 28,
            transform: `scale(${bannerScale})`,
          }}
        >
          <div
            style={{
              color: "#C6F36B",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 4,
              marginBottom: 8,
            }}
          >
            CORRECT ANSWER
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
            }}
          >
            <span
              style={{
                color: "#F5F3EB",
                fontSize: 42,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              Option B:
            </span>
            <span
              style={{
                color: "#C6F36B",
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 2,
              }}
            >
              true, false, true
            </span>
          </div>
        </div>

        <div
          style={{
            color: "#87919B",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 16,
          }}
        >
          STEP-BY-STEP BREAKDOWN
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {rows.map((row) => {
            const opacity = interpolate(
              localFrame,
              [row.triggerFrame, row.triggerFrame + 14],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <div
                key={row.code}
                style={{
                  padding: 24,
                  borderRadius: 18,
                  background: "rgba(24, 34, 43, 0.96)",
                  border: row.visible
                    ? `1px solid ${row.resultColor}55`
                    : "1px solid rgba(255,255,255,0.08)",
                  opacity: row.visible ? opacity : 0.25,
                  transform: `translateY(${row.visible ? (1 - opacity) * 14 : 10}px)`,
                  transition: "border 0.3s ease",
                  boxShadow: row.visible && opacity > 0.8 ? `0 8px 30px ${row.resultColor}15` : "none",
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
                      color: "#9A8BFF",
                      fontSize: 30,
                      fontWeight: 800,
                      fontFamily: "Consolas, monospace",
                    }}
                  >
                    {row.code}
                  </span>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        backgroundColor: `${row.resultColor}20`,
                        color: row.resultColor,
                        padding: "3px 10px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: 1,
                      }}
                    >
                      {row.badge}
                    </span>
                    <span
                      style={{
                        color: row.resultColor,
                        fontSize: 32,
                        fontWeight: 900,
                      }}
                    >
                      → {row.result}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    color: row.visible ? "#F5F3EB" : "#65717D",
                    fontSize: 20,
                    lineHeight: 1.45,
                    fontWeight: 500,
                  }}
                >
                  {row.explanation}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sync with: "Dhyan rahe, JVM additional values bhi cache kar sakti hai." */}
        <div
          style={{
            marginTop: 22,
            padding: "18px 22px",
            borderLeft: "5px solid #FFAA70",
            background: "rgba(255,170,112,0.12)",
            borderRadius: "0 16px 16px 0",
            color: "#F5F3EB",
            fontSize: 19,
            lineHeight: 1.5,
            opacity: showNote ? 1 : 0.25,
            transform: `translateY(${showNote ? 0 : 8}px)`,
          }}
        >
          <span style={{ color: "#FFAA70", fontWeight: 800 }}>*Important Note:</span>{" "}
          JVM flag <code style={{ color: "#C6F36B", backgroundColor: "rgba(0,0,0,0.3)", padding: "2px 6px", borderRadius: 4 }}>-XX:AutoBoxCacheMax</code> use karke JVM 128 ya higher values ko bhi cache kar sakti hai.
        </div>
      </div>
    </AbsoluteFill>
  );
};
