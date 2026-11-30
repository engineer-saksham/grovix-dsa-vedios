
import React from "react";
import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type CodeEditorProps = {
  code?: string[];
  title?: string;
  startFrame?: number;
  charsPerSecond?: number;
};

const KEYWORDS = [
  "Integer",
  "System",
  "out",
  "println",
  "new",
  "public",
  "static",
  "class",
];

const CodeEditor: React.FC<CodeEditorProps> = ({
  code = [
    "Integer a = 127;",
    "Integer b = 127;",
    "",
    "Integer x = 128;",
    "Integer y = 128;",
    "",
    "System.out.println(a == b);",
    "System.out.println(x == y);",
    "System.out.println(x.equals(y));",
  ],
  title = "IntegerCache.java",
  startFrame = 0,
  charsPerSecond = 22,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const elapsedFrames = Math.max(0, frame - startFrame);
  const elapsedSeconds = elapsedFrames / fps;

  const totalCharacters = code.reduce(
    (total, line) => total + line.length + 1,
    0
  );

  const visibleCharacters = Math.min(
    totalCharacters,
    Math.floor(elapsedSeconds * charsPerSecond)
  );

  let characterCount = 0;
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  const panelOpacity = interpolate(
    frame - startFrame,
    [0, 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const renderLine = (line: string) => {
    const tokens = line.split(
      /(Integer|System|out|println|new|public|static|class|127|128|true|false|equals|==)/g
    );

    return tokens.map((token, index) => {
      let color = "#F5F3EB";

      if (KEYWORDS.includes(token)) {
        color = "#9A8BFF";
      } else if (token === "127" || token === "128" || token === "true") {
        color = "#C6F36B";
      } else if (token === "false" || token === "==" || token === "equals") {
        color = "#FFAA70";
      }

      return (
        <span key={index} style={{ color }}>
          {token}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#151B22",
        border: "1px solid rgba(245,243,235,0.14)",
        borderRadius: 20,
        overflow: "hidden",
        opacity: panelOpacity,
        boxShadow:
          "0 20px 70px rgba(0,0,0,0.35), 0 0 35px rgba(198,243,107,0.05)",
        fontFamily: "Consolas, monospace",
      }}
    >
      <div
        style={{
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#1B232D",
          borderBottom: "1px solid rgba(245,243,235,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#FFAA70",
            }}
          />
          <span
            style={{
              color: "#F5F3EB",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {title}
          </span>
        </div>

        <span
          style={{
            color: "#C6F36B",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          JAVA
        </span>
      </div>

      <div style={{ padding: "30px 20px", minHeight: 370 }}>
        {code.map((line, index) => {
          const lineNumber = index + 1;
          const remaining = visibleCharacters - characterCount;

          const visibleLength = Math.max(
            0,
            Math.min(line.length, remaining)
          );

          characterCount += line.length + 1;

          const visibleText = line.slice(0, visibleLength);
          const isCurrentLine =
            remaining >= 0 && remaining <= line.length;

          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "flex-start",
                minHeight: 39,
                fontSize: 21,
                lineHeight: "39px",
                whiteSpace: "pre",
              }}
            >
              <span
                style={{
                  width: 48,
                  flexShrink: 0,
                  color: "#65717D",
                  textAlign: "right",
                  paddingRight: 22,
                  fontSize: 17,
                }}
              >
                {lineNumber}
              </span>

              <span style={{ flex: 1 }}>
                {renderLine(visibleText)}
                {isCurrentLine &&
                  visibleLength < line.length &&
                  cursorVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 3,
                        height: 25,
                        backgroundColor: "#C6F36B",
                        verticalAlign: "middle",
                        marginLeft: 2,
                      }}
                    />
                  )}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: "14px 24px",
          backgroundColor: "#1B232D",
          borderTop: "1px solid rgba(245,243,235,0.1)",
          display: "flex",
          justifyContent: "space-between",
          color: "#87919B",
          fontSize: 13,
          letterSpacing: 1,
        }}
      >
        <span>GROVIX JAVA CHALLENGE</span>
        <span>JAVA · UTF-8</span>
      </div>
    </div>
  );
};

export default CodeEditor;
