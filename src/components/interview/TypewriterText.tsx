import React from "react";
import { TextSegment } from "../../data/debuggingInterviewData";

export type TypewriterTextProps = {
  lines: TextSegment[][];
  charsRevealed: number;
  totalChars: number;
  isTyping: boolean;
  fontSize?: number;
  lineHeight?: number;
  fontFamily: string;
};

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  lines,
  charsRevealed,
  isTyping,
  fontSize = 38,
  lineHeight = 60,
  fontFamily,
}) => {
  let charCounter = 0;

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        lineHeight: `${lineHeight}px`,
        color: "#FFFFFF",
        whiteSpace: "pre-wrap",
      }}
    >
      {lines.map((line, lineIdx) => {
        let isCursorInThisLine = false;

        return (
          <div key={lineIdx} style={{ minHeight: lineHeight }}>
            {line.map((seg, segIdx) => {
              const segStart = charCounter;
              const segEnd = segStart + seg.text.length;
              charCounter = segEnd;

              if (charsRevealed <= segStart) {
                return null;
              }

              const visibleLength = Math.min(seg.text.length, charsRevealed - segStart);
              const visibleText = seg.text.slice(0, visibleLength);

              if (charsRevealed >= segStart && charsRevealed <= segEnd) {
                isCursorInThisLine = true;
              }

              return (
                <span
                  key={segIdx}
                  style={{
                    color: seg.color || "#FFFFFF",
                    fontWeight: seg.color ? 700 : 500,
                    transition: "color 0.2s ease",
                  }}
                >
                  {visibleText}
                </span>
              );
            })}

            {/* Blinking cursor at current typing position */}
            {isTyping && isCursorInThisLine && (
              <span
                style={{
                  display: "inline-block",
                  width: 10,
                  height: fontSize * 0.85,
                  backgroundColor: "#43D65B",
                  marginLeft: 4,
                  verticalAlign: "middle",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
