import React from "react";
import { AbsoluteFill, Composition } from "remotion";

import { COLORS, VIDEO } from "./brand/theme";
import { LinkedList } from "./components/LinkedList";
import { FloydPointers } from "./components/FloydPointers";
import { InterviewCard } from "./videos/InterviewCard";
import { JavaIntegerCache } from "./videos/JavaIntegerCache";
import { BestTimeToBuyStock } from "./videos/BestTimeToBuyStock";
import { JavaInterviewEpisode01 } from "./videos/JavaInterviewEpisode01";
import { GrovixDijkstraAlgorithm } from "./videos/GrovixDijkstraAlgorithm";
import { GrovixDebuggingInterview } from "./videos/GrovixDebuggingInterview";
import { GrovixRecursionInterview } from "./videos/GrovixRecursionInterview";
import { GrovixNullUndefinedInterview } from "./videos/GrovixNullUndefinedInterview";
import { GrovixCompilerInterview } from "./videos/GrovixCompilerInterview";
import { GrovixGitInterview } from "./videos/GrovixGitInterview";
import { GrovixTwoPointerInterview } from "./videos/GrovixTwoPointerInterview";
import { GrovixAsyncAwaitInterview } from "./videos/GrovixAsyncAwaitInterview";
import { GarimaDeekshaTribute } from "./videos/GarimaDeekshaTribute";
import { GrovixRagSystemDesign } from "./videos/rag/GrovixRagSystemDesign";

const MyComponent: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${COLORS.bgNavy} 0%, ${COLORS.bgDark} 75%)`,
      }}
    >
      <LinkedList values={[3, 7, 9, 12, 5]} cycleTo={1} appearAt={10} />
      <FloydPointers count={5} cycleTo={1} startFrame={150} />
    </AbsoluteFill>
  );
};

export const MyComposition: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComponent}
        durationInFrames={3600}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      <Composition
        id="InterviewCard"
        component={InterviewCard}
        durationInFrames={368}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="JavaIntegerCache"
        component={JavaIntegerCache}
        durationInFrames={2250}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="BestTimeToBuyStock"
        component={BestTimeToBuyStock}
        durationInFrames={3690}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="JavaInterviewEpisode01"
        component={JavaInterviewEpisode01}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixDijkstraAlgorithm"
        component={GrovixDijkstraAlgorithm}
        durationInFrames={7455}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixDebuggingInterview"
        component={GrovixDebuggingInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixRecursionInterview"
        component={GrovixRecursionInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixNullUndefinedInterview"
        component={GrovixNullUndefinedInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixCompilerInterview"
        component={GrovixCompilerInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixGitInterview"
        component={GrovixGitInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixTwoPointerInterview"
        component={GrovixTwoPointerInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixAsyncAwaitInterview"
        component={GrovixAsyncAwaitInterview}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GarimaDeekshaTribute"
        component={GarimaDeekshaTribute}
        durationInFrames={2460}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GrovixRagSystemDesign"
        component={GrovixRagSystemDesign}
        durationInFrames={3533}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
