import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

import GridBackground from "../components/GridBackground";
import LevelHeader from "../components/LevelHeader";
import CodeEditor from "../components/CodeEditor";
import MemoryVisualization from "../components/MemoryVisualization";
import { QuizPanel } from "../components/QuizPanel";
import { OutputReveal } from "../components/OutputReveal";
import { DialogueBar } from "../components/DialogueBar";

/**
 * Scene 1: Intro (0.00s - 10.33s / Frames 0 - 310)
 * Spoken narration:
 * "Java developers, aaj hum explore karenge ek interesting interview trap: Integer Cache.
 *  Ek simple code, lekin output kafi surprising ho sakta hai."
 */
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const codeFade = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GridBackground />
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 65,
          right: 65,
          opacity: titleOpacity,
        }}
      >
        <div style={{ color: "#C6F36B", fontSize: 24, fontWeight: 800, letterSpacing: 5 }}>
          GROVIX INFOTECH / JAVA SERIES
        </div>
        <div style={{ color: "#F5F3EB", fontSize: 78, fontWeight: 900, lineHeight: 1.08, marginTop: 25 }}>
          INTEGER
          <br />
          <span style={{ color: "#C6F36B" }}>CACHE TRAP</span>
        </div>
        <div style={{ color: "#87919B", fontSize: 26, marginTop: 18 }}>
          A small Java detail. A tricky interview trap.
        </div>
      </div>

      {/* Code Editor preview fades in when narrator mentions: "Ek simple code, lekin output kafi surprising ho sakta hai." */}
      <div
        style={{
          position: "absolute",
          top: 590,
          left: 45,
          right: 45,
          opacity: codeFade,
          transform: `translateY(${(1 - codeFade) * 25}px)`,
        }}
      >
        <CodeEditor startFrame={85} charsPerSecond={35} />
      </div>

      <DialogueBar
        text="Java developers, aaj hum explore karenge ek interesting interview trap: Integer Cache."
        duration={300}
      />
    </AbsoluteFill>
  );
};

/**
 * Scene 2: Level 01 - Integer 127 Cache Visualization (10.33s - 25.90s / Frames 310 - 777)
 * Spoken narration:
 * "Sabse pehle dekho: Integer a aur b ki value hai 127.
 *  Java mein -128 se +127 tak integer caching guaranteed hoti hai.
 *  Isiliye dono references same cached object ko point karte hain.
 *  Result: True."
 */
const LevelOne: React.FC = () => (
  <AbsoluteFill>
    <GridBackground />
    <LevelHeader
      level="LEVEL 01"
      title="The Familiar Range"
      subtitle="Integer 127 & Default Cache Guarantee"
      episode="JAVA CHALLENGE"
      progress={25}
    />
    <div style={{ position: "absolute", top: 480, left: 45, right: 45 }}>
      {/* 
        - 10.3s - 14.85s: a=127, b=127 variable references appear
        - 14.85s - 20.18s: -128 to +127 guaranteed cache range banner
        - 20.68s - 23.66s (local frame 310 - 360): arrows draw into single cached 127 object
        - 24.22s (local frame 415): "a == b -> true" reveals
      */}
      <MemoryVisualization
        mode="127"
        sharedArrowFrame={[310, 360]}
        sharedResultFrame={415}
      />
    </div>
    <DialogueBar
      text="Java mein -128 se +127 tak integer caching guaranteed hoti hai. Dono same object ko point karte hain."
      duration={455}
    />
  </AbsoluteFill>
);

/**
 * Scene 3: Level 02 - Integer 128 Separate Reference Visualization (25.90s - 37.50s / Frames 777 - 1125)
 * Spoken narration:
 * "Ab value change karte hain: 128.
 *  Typical JVM mein is value ke liye separate objects create ho sakte hain.
 *  Isiliye reference comparison ka result false aa sakta hai.
 *  Yahin hai actual trap."
 */
const LevelTwo: React.FC = () => (
  <AbsoluteFill>
    <GridBackground />
    <LevelHeader
      level="LEVEL 02"
      title="Cross the Boundary"
      subtitle="Integer 128 & Separate Heap Objects"
      episode="JAVA CHALLENGE"
      progress={50}
    />
    <div style={{ position: "absolute", top: 480, left: 45, right: 45 }}>
      {/*
        - 25.9s - 28.0s: x=128, y=128 appear
        - 28.58s - 31.9s (local frame 80 - 140): separate heap objects created
        - 32.45s (local frame 196): x == y -> false pops
        - 35.53s: actual trap highlighted
      */}
      <MemoryVisualization
        mode="128"
        separateObjectsFrame={[80, 140]}
        separateResultFrame={196}
      />
    </div>
    <DialogueBar
      text="128 par typical JVM separate objects create karti hai. Isliye reference comparison false ho sakta hai."
      duration={335}
    />
  </AbsoluteFill>
);

/**
 * Scene 4: Quiz Scene (37.50s - 48.60s / Frames 1125 - 1458)
 * Spoken narration:
 * "Ab tumhari baari. Screen par diye gaye code ka output guess karo.
 *  Teen comparisons hain. Kya output true, true, true hoga?
 *  Ya true, false, true? Think carefully!"
 */
const QuizScene: React.FC = () => (
  <AbsoluteFill>
    <GridBackground />
    {/*
      Options stagger with narrator:
      - Local frame 156 (~42.7s): "Kya output true, true, true hoga?" (Option A)
      - Local frame 230 (~45.16s): "Ya true, false, true?" (Option B)
      - Countdown ticks down through "Think carefully!"
      - Answer is NOT revealed yet; reveal occurs in next scene when narrator announces it.
    */}
    <QuizPanel
      question="What will these 3 comparisons print?"
      options={["true, true, true", "true, false, true", "false, false, true"]}
      correctAnswer={1}
      revealFrame={9999}
      startFrame={0}
      showCodeSnippet={true}
      optionDelays={[150, 225, 260]}
      countdownDurationSec={11}
    />
    <DialogueBar
      text="Code ka output guess karo: teen comparisons hain. Think carefully!"
      duration={320}
    />
  </AbsoluteFill>
);

/**
 * Scene 5: Reveal Scene & Step-by-Step Breakdown (48.60s - 68.07s / Frames 1458 - 2042)
 * Spoken narration:
 * "Correct answer hai: true, false, true.
 *  Pehle comparison mein references same cached object ko point karte hain.
 *  Doosre mein, typical JVM par references different ho sakte hain.
 *  Aur equals method values compare karta hai, references nahi. Isiliye third result true hai.
 *  Dhyan rahe, JVM additional values bhi cache kar sakti hai."
 */
const RevealScene: React.FC = () => (
  <AbsoluteFill>
    <GridBackground />
    {/*
      - Frame 0 (48.59s): Answer Banner reveals: true, false, true
      - Frame 86 (51.46s): Row 1 (a == b -> true)
      - Frame 195 (55.09s): Row 2 (x == y -> false*)
      - Frame 300 (58.61s): Row 3 (x.equals(y) -> true)
      - Frame 470 (64.25s): Note (-XX:AutoBoxCacheMax)
    */}
    <OutputReveal
      startFrame={0}
      row1Frame={86}
      row2Frame={195}
      row3Frame={300}
      noteFrame={470}
    />
    <DialogueBar
      text="Correct answer: true, false, true! equals() method values compare karta hai, references nahi."
      duration={570}
    />
  </AbsoluteFill>
);

/**
 * Scene 6: Outro & GROVIX.TECH Branding (68.07s - 75.00s / Frames 2042 - 2250)
 * Spoken narration:
 * "More Java interview challenges ke liye follow karo Grovix Infotech.
 *  Think. Code. Master."
 */
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleFade = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Narration synchronization:
  // "Think," spoken at ~71.78s (local frame 112)
  // "Code," spoken at ~72.43s (local frame 131)
  // "Master." spoken at ~73.00s (local frame 148)
  const thinkOpacity = interpolate(frame, [110, 116], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const codeOpacity = interpolate(frame, [129, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = interpolate(frame, [146, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const brandGlow = interpolate(frame, [30, 60], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GridBackground />
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 50,
          right: 50,
          textAlign: "center",
          opacity: titleFade,
        }}
      >
        {/* Company Title */}
        <div
          style={{
            color: "#87919B",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 6,
          }}
        >
          FOLLOW
        </div>

        <div
          style={{
            color: "#F5F3EB",
            fontSize: 66,
            fontWeight: 900,
            letterSpacing: 2,
            marginTop: 14,
          }}
        >
          GROVIX INFOTECH
        </div>

        {/* Dynamic Think. Code. Master. synchronous reveal */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            marginTop: 45,
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          <span style={{ color: "#9A8BFF", opacity: thinkOpacity }}>
            THINK.
          </span>
          <span style={{ color: "#FFAA70", opacity: codeOpacity }}>
            CODE.
          </span>
          <span style={{ color: "#C6F36B", opacity: masterOpacity }}>
            MASTER.
          </span>
        </div>

        {/* Final Visual Brand Text: GROVIX.TECH (Requirement 10) */}
        <div
          style={{
            marginTop: 75,
            padding: "26px 40px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(198, 243, 107, 0.18) 0%, rgba(20, 28, 38, 0.95) 100%)",
            border: "2px solid #C6F36B",
            boxShadow: `0 0 50px rgba(198, 243, 107, ${0.25 * brandGlow})`,
            display: "inline-block",
          }}
        >
          <div
            style={{
              color: "#87919B",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 5,
              marginBottom: 8,
            }}
          >
            OFFICIAL PLATFORM
          </div>
          <div
            style={{
              color: "#C6F36B",
              fontSize: 56,
              fontWeight: 900,
              letterSpacing: 4,
              fontFamily: "Arial, sans-serif",
            }}
          >
            GROVIX.TECH
          </div>
        </div>

        <div style={{ color: "#87919B", fontSize: 24, marginTop: 45 }}>
          More Java Interview Challenges Coming Soon
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const JavaIntegerCache: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#111820" }}>
    {/* 1. Voiceover Audio - Exact single MP3 uploaded by user, loudness-normalized (-14.5 LUFS) with limiter & clarity */}
    <Audio src={staticFile("voiceover.mp3")} />

    {/* 5 & 6. Subtle background technology music at reduced low volume so it never overpowers narration */}
    <Audio src={staticFile("tech-bgm.wav")} volume={0.015} />

    {/* Scene 1: Intro (0.00s - 10.33s / Frames 0 to 310) */}
    <Sequence from={0} durationInFrames={310}>
      <IntroScene />
    </Sequence>

    {/* Scene 2: Level 01 - Integer 127 Cache Visualization (10.33s - 25.90s / Frames 310 to 777) */}
    <Sequence from={310} durationInFrames={467}>
      <LevelOne />
    </Sequence>

    {/* Scene 3: Level 02 - Integer 128 Separate Reference Visualization (25.90s - 37.50s / Frames 777 to 1125) */}
    <Sequence from={777} durationInFrames={348}>
      <LevelTwo />
    </Sequence>

    {/* Scene 4: Quiz Scene (37.50s - 48.60s / Frames 1125 to 1458) */}
    <Sequence from={1125} durationInFrames={333}>
      <QuizScene />
    </Sequence>

    {/* Scene 5: Reveal Scene & Step-by-Step Breakdown (48.60s - 68.07s / Frames 1458 to 2042) */}
    <Sequence from={1458} durationInFrames={584}>
      <RevealScene />
    </Sequence>

    {/* Scene 6: Outro & GROVIX.TECH Branding (68.07s - 75.00s / Frames 2042 to 2250) */}
    <Sequence from={2042} durationInFrames={208}>
      <OutroScene />
    </Sequence>
  </AbsoluteFill>
);
