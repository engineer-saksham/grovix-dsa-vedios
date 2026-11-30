// File: src/videos/InterviewCard.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { Avatar } from "../components/Avatar";
import { ColoredLine } from "../components/ColoredLine";
import { Handle } from "../components/Handle";
import { SocialIcon } from "../components/SocialIcon";
import { defaultInterviewCard } from "../data/interviewCard";
import type { InterviewCardData } from "../data/interviewCard";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const L = {
  avatarX: 85,
  textX: 189,
  firstLabelY: 402,
  labelToText: 100,
  linePitch: 101,
  blockGap: 160,
  fontSize: 33,
  footerY: 1657,
  labelColor: "#9a9a9a",
};

// Timeline (frames, 30 FPS)
const T = {
  drawStart: 0,
  drawEnd: 24,
  fillEnd: 38,
  handleStart: 30,
  handleEnd: 44,
  outroStart: 249,
  outroDim: 279,
  smallGone: 261,
  bigFillStart: 265,
  bigFillEnd: 290,
  bigHandleStart: 270,
  bigHandleEnd: 290,
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const ramp = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], clamp);

const rowStyle = (centerY: number, left: number): React.CSSProperties => ({
  position: "absolute",
  left,
  top: centerY - 50,
  height: 100,
  lineHeight: "100px",
  fontSize: L.fontSize,
  fontFamily,
  whiteSpace: "pre",
});

export const InterviewCard: React.FC<{ data?: InterviewCardData }> = ({
  data = defaultInterviewCard,
}) => {
  const frame = useCurrentFrame();

  let y = L.firstLabelY;
  const placed = data.blocks.map((block) => {
    const labelY = y;
    const textYs = block.lines.map(
      (_, i) => labelY + L.labelToText + i * L.linePitch
    );
    y = textYs[textYs.length - 1] + L.blockGap;
    return { block, labelY, textYs };
  });

  const m = data.footerText.match(/^(\{)(.*)(\})$/);

  const contentOpacity = interpolate(
    frame,
    [T.outroStart, T.outroDim],
    [1, 0.12],
    clamp
  );

  const showLogo = data.logoType === "instagram";
  const smallOpacity = 1 - ramp(frame, T.outroStart, T.smallGone);
  const smallDraw = ramp(frame, T.drawStart, T.drawEnd);
  const smallFill = ramp(frame, T.drawEnd, T.fillEnd);
  const smallHandleOpacity =
    ramp(frame, T.handleStart, T.handleEnd) * smallOpacity;

  const bigOpacity = ramp(frame, T.outroStart, T.smallGone);
  const bigFill = ramp(frame, T.bigFillStart, T.bigFillEnd);
  const bigHandleOpacity = ramp(frame, T.bigHandleStart, T.bigHandleEnd);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <AbsoluteFill style={{ opacity: contentOpacity }}>
        {placed.map(({ block, labelY, textYs }, bi) => (
          <React.Fragment key={bi}>
            <div
              style={{
                position: "absolute",
                left: L.avatarX,
                top: labelY - 35,
              }}
            >
              <Avatar speaker={block.speaker} size={70} />
            </div>

            <div style={{ ...rowStyle(labelY, L.textX), color: L.labelColor }}>
              {block.label}
            </div>

            {block.lines.map((line, li) => (
              <div key={li} style={rowStyle(textYs[li], L.textX)}>
                <ColoredLine line={line} />
              </div>
            ))}
          </React.Fragment>
        ))}

        <div
          style={{
            position: "absolute",
            left: 0,
            width: 1080,
            top: L.footerY - 50,
            height: 100,
            lineHeight: "100px",
            textAlign: "center",
            fontSize: 29,
            fontFamily,
            whiteSpace: "pre",
            color: "#505050",
          }}
        >
          {m ? (
            <>
              <span style={{ color: "#41a328" }}>{m[1]}</span>
              {m[2]}
              <span style={{ color: "#41a328" }}>{m[3]}</span>
            </>
          ) : (
            data.footerText
          )}
        </div>
      </AbsoluteFill>

      {showLogo && (
        <>
          {/* Chhota icon + handle (top-right) */}
          <div
            style={{
              position: "absolute",
              left: 967 - 29,
              top: 487 - 29,
              opacity: smallOpacity,
            }}
          >
            <SocialIcon
              size={58}
              draw={smallDraw}
              fill={smallFill}
              gradientId="igSmall"
            />
          </div>
          <div
            style={{
              position: "absolute",
              right: 1080 - 993,
              top: 540,
              height: 60,
              lineHeight: "60px",
              opacity: smallHandleOpacity,
            }}
          >
            <Handle text={data.handle} fontSize={34} />
          </div>

          {/* Bada icon + handle (outro, center) */}
          <div
            style={{
              position: "absolute",
              left: 540 - 72,
              top: 900 - 72,
              opacity: bigOpacity,
            }}
          >
            <SocialIcon size={144} draw={1} fill={bigFill} gradientId="igBig" />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              width: 1080,
              top: 1045,
              height: 60,
              lineHeight: "60px",
              textAlign: "center",
              opacity: bigHandleOpacity,
            }}
          >
            <Handle text={data.handle} fontSize={46} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};