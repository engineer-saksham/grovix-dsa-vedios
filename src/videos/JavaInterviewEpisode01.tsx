import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  Easing,
  Img,
} from "remotion";

import { PrimitiveDataCubes3D } from "../components/interview/PrimitiveDataCubes3D";
import { WrapperTransformation3D } from "../components/interview/WrapperTransformation3D";
import { InterviewHUD } from "../components/interview/InterviewHUD";
import { VerdictScene } from "../components/interview/VerdictScene";

/**
 * GROVIX JAVA INTERVIEW SERIES — EPISODE 01
 * Topic: Why is Java not 100% Object-Oriented?
 * Duration: 40 seconds / 1200 frames @ 30 FPS
 * Format: 1080x1920 (9:16 Vertical Reel)
 */

/**
 * SCENE 1 — INTERVIEW QUESTION (Frames 0 to 210 / 0.0s to 7.0s)
 * - 0 to 45: Corporate boardroom establishing shot with smooth dolly-in
 * - 45 to 210: Cut to Interviewer asking: "Why is Java not 100% Object-Oriented?"
 * - Elegant 3D Question Typography
 */
const Scene1Question: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: Room establishing (frames 0 to 50)
  const roomZoom = interpolate(frame, [0, 50], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roomFade = interpolate(frame, [38, 50], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Part B: Interviewer asking (frames 45 to 210)
  const interviewerZoom = interpolate(frame, [45, 210], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* 1. Establishing Room Shot */}
      {frame < 50 && (
        <AbsoluteFill style={{ opacity: roomFade }}>
          <Img
            src={staticFile("interview/room_establishing.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${roomZoom})`,
            }}
          />
          {/* Subtle cinematic gradient vignette */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 50%, transparent 40%, rgba(2, 4, 10, 0.7) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* 2. Interviewer Speaking Shot */}
      {frame >= 40 && (
        <AbsoluteFill>
          <Img
            src={staticFile("interview/interviewer_speaking.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interviewerZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.5) 0%, transparent 35%, rgba(2,4,10,0.75) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* HUD & Question Typography */}
      <InterviewHUD
        speaker="INTERVIEWER"
        showQuestionCard={frame >= 45}
        subtitleText={
          frame >= 45 ? "Why is Java not 100% Object-Oriented?" : undefined
        }
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 2 — CANDIDATE 1 (Frames 210 to 480 / 7.0s to 16.0s)
 * - 210 to 350: Candidate 1 answering: "Because Java supports primitive data types."
 * - 3D Floating Primitive Data Cubes (int, char, boolean, double)
 * - 350 to 480: Cut to Interviewer unconvinced / disappointed reaction
 */
const Scene2Candidate1: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: Candidate 1 (frames 0 to 140 / global 210 to 350)
  const candZoom = interpolate(frame, [0, 140], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const candFade = interpolate(frame, [130, 145], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Part B: Interviewer unconvinced (frames 140 to 270 / global 350 to 480)
  const reactZoom = interpolate(frame, [140, 270], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* 1. Candidate 1 Answering */}
      {frame < 145 && (
        <AbsoluteFill style={{ opacity: candFade }}>
          <Img
            src={staticFile("interview/candidate1_answering.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${candZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.55) 0%, rgba(2,4,10,0.2) 40%, rgba(2,4,10,0.85) 100%)",
            }}
          />

          {/* 3D Floating Primitive Cubes Overlay */}
          <PrimitiveDataCubes3D startFrame={15} />
        </AbsoluteFill>
      )}

      {/* 2. Interviewer Unconvinced Reaction */}
      {frame >= 140 && (
        <AbsoluteFill>
          <Img
            src={staticFile("interview/interviewer_unimpressed.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${reactZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.5) 0%, transparent 40%, rgba(2,4,10,0.8) 100%)",
            }}
          />

          {/* Assessment Callout */}
          <div
            style={{
              position: "absolute",
              top: "24%",
              left: "10%",
              right: "10%",
              textAlign: "center",
              zIndex: 70,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(35, 15, 20, 0.94)",
                border: "2px solid #FF5577",
                boxShadow: "0 0 35px rgba(255, 85, 119, 0.4)",
              }}
            >
              <div
                style={{
                  color: "#FF8E8E",
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: 2.5,
                }}
              >
                INTERVIEWER EVALUATION
              </div>
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: 24,
                  fontWeight: 900,
                  marginTop: 4,
                }}
              >
                Incomplete &amp; Brief Answer
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* HUD & Dialogue Subtitles */}
      <InterviewHUD
        speaker={frame < 140 ? "CANDIDATE 1" : "INTERVIEWER"}
        subtitleText={
          frame < 140
            ? "Because Java supports primitive data types."
            : "Factually true, but lacks architectural explanation."
        }
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 3 — CANDIDATE 2 (Frames 480 to 960 / 16.0s to 32.0s / 16.0s duration)
 * - 480 to 760: Candidate 2 explaining with calm confidence
 *   "Java supports primitive types like int, char, boolean and double, which are not objects.
 *    Wrapper classes like Integer and Character allow these values to be represented as objects."
 * - Detailed 3D Transformation: int -> Integer & char -> Character
 * - 760 to 960: Cut to Interviewer impressed, nodding with approval
 */
const Scene3Candidate2: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: Candidate 2 speaking (frames 0 to 280 / global 480 to 760)
  const candZoom = interpolate(frame, [0, 280], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const candFade = interpolate(frame, [270, 285], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Part B: Interviewer impressed (frames 280 to 480 / global 760 to 960)
  const impressedZoom = interpolate(frame, [280, 480], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Dialogue subtitles timeline:
  // Subtitle 1: 0 to 160 (0s to ~5.3s)
  // Subtitle 2: 160 to 280 (~5.3s to ~9.3s)
  const currentSubtitle =
    frame < 160
      ? "Java supports primitive types like int, char, boolean and double, which are not objects."
      : frame < 280
      ? "Wrapper classes like Integer and Character allow these values to be represented as objects."
      : "Exceptional explanation! Clear grasp of Java's hybrid OOP architecture.";

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* 1. Candidate 2 Speaking */}
      {frame < 285 && (
        <AbsoluteFill style={{ opacity: candFade }}>
          <Img
            src={staticFile("interview/candidate2_confident.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${candZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.55) 0%, rgba(2,4,10,0.2) 35%, rgba(2,4,10,0.85) 100%)",
            }}
          />

          {/* 3D Wrapper Transformation Stage Overlay */}
          <WrapperTransformation3D startFrame={20} />
        </AbsoluteFill>
      )}

      {/* 2. Interviewer Impressed Reaction */}
      {frame >= 280 && (
        <AbsoluteFill>
          <Img
            src={staticFile("interview/interviewer_impressed.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${impressedZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,4,10,0.5) 0%, transparent 40%, rgba(2,4,10,0.8) 100%)",
            }}
          />

          {/* Approval Callout */}
          <div
            style={{
              position: "absolute",
              top: "24%",
              left: "10%",
              right: "10%",
              textAlign: "center",
              zIndex: 70,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 26px",
                borderRadius: 20,
                backgroundColor: "rgba(12, 28, 20, 0.94)",
                border: "2.5px solid #C6F36B",
                boxShadow: "0 0 40px rgba(198, 243, 107, 0.45)",
              }}
            >
              <div
                style={{
                  color: "#C6F36B",
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: 2.5,
                }}
              >
                INTERVIEWER EVALUATION
              </div>
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: 24,
                  fontWeight: 900,
                  marginTop: 4,
                }}
              >
                Strong Technical Depth &amp; Structure ✔
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* HUD & Subtitles */}
      <InterviewHUD
        speaker={frame < 280 ? "CANDIDATE 2" : "INTERVIEWER"}
        subtitleText={currentSubtitle}
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 4 — FINAL VERDICT & GROVIX OUTRO (Frames 960 to 1200 / 32.0s to 40.0s)
 * - Dual Candidate Comparison in Interview Room
 * - SAME QUESTION. DIFFERENT IMPACT.
 * - GROVIX.TECH — Think. Communicate. Succeed.
 */
const Scene4FinalVerdict: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* Comparison Cards, 3D Typography & Outro */}
      <VerdictScene />

      {/* Top Header */}
      <InterviewHUD speaker="VERDICT" />
    </AbsoluteFill>
  );
};

export const JavaInterviewEpisode01: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* Background Technology Music (Low Volume, strictly under dialogue) */}
      <Audio src={staticFile("tech-bgm.wav")} volume={0.016} />

      {/* DIALOGUE TRACK 1: Interviewer Question (Starts at 1.5s / Frame 45) */}
      <Sequence from={45} durationInFrames={125}>
        <Audio src={staticFile("interview/interviewer_q.mp3")} volume={1.0} />
      </Sequence>

      {/* DIALOGUE TRACK 2: Candidate 1 Answer (Starts at 7.5s / Frame 225) */}
      <Sequence from={225} durationInFrames={115}>
        <Audio src={staticFile("interview/candidate1_a.mp3")} volume={1.0} />
      </Sequence>

      {/* DIALOGUE TRACK 3: Candidate 2 Answer (Starts at 16.5s / Frame 495) */}
      <Sequence from={495} durationInFrames={350}>
        <Audio src={staticFile("interview/candidate2_a.mp3")} volume={1.0} />
      </Sequence>

      {/* SOUND EFFECTS AT CRITICAL MOMENTS */}
      {/* Question Card Ping (Frame 50) */}
      <Sequence from={50} durationInFrames={25}>
        <Audio src={staticFile("audio/tick.wav")} volume={0.2} />
      </Sequence>

      {/* Candidate 1 Data Cubes Hologram Ping (Frame 235) */}
      <Sequence from={235} durationInFrames={30}>
        <Audio src={staticFile("audio/tick.wav")} volume={0.25} />
      </Sequence>

      {/* Candidate 2 Autoboxing Transformation Shimmer (Frame 580) */}
      <Sequence from={580} durationInFrames={35}>
        <Audio src={staticFile("audio/buy_ping.wav")} volume={0.22} />
      </Sequence>

      {/* Interviewer Approval Chime (Frame 770) */}
      <Sequence from={770} durationInFrames={40}>
        <Audio src={staticFile("audio/sell_ping.wav")} volume={0.22} />
      </Sequence>

      {/* Final Verdict Impact (Frame 970) */}
      <Sequence from={970} durationInFrames={35}>
        <Audio src={staticFile("audio/buy_ping.wav")} volume={0.25} />
      </Sequence>

      {/* OUTRO Chime (Frame 1100) */}
      <Sequence from={1100} durationInFrames={40}>
        <Audio src={staticFile("audio/sell_ping.wav")} volume={0.25} />
      </Sequence>

      {/* SCENE COMPOSITIONS (Total: 1200 frames / 40.0s @ 30 FPS) */}

      {/* Scene 1: The Interview Question (0 to 210 / 0.0s to 7.0s) */}
      <Sequence from={0} durationInFrames={210}>
        <Scene1Question />
      </Sequence>

      {/* Scene 2: Candidate 1 Answer & 3D Primitives (210 to 480 / 7.0s to 16.0s) */}
      <Sequence from={210} durationInFrames={270}>
        <Scene2Candidate1 />
      </Sequence>

      {/* Scene 3: Candidate 2 Answer & 3D Wrapper Transformation (480 to 960 / 16.0s to 32.0s) */}
      <Sequence from={480} durationInFrames={480}>
        <Scene3Candidate2 />
      </Sequence>

      {/* Scene 4: Final Verdict & Grovix Outro (960 to 1200 / 32.0s to 40.0s) */}
      <Sequence from={960} durationInFrames={240}>
        <Scene4FinalVerdict />
      </Sequence>
    </AbsoluteFill>
  );
};
