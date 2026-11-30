import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { GridBackground } from "./components/GridBackground";
import { Scene0Hook } from "./scenes/Scene0Hook";
import { Scene1Extraction } from "./scenes/Scene1Extraction";
import { Scene2Chunking } from "./scenes/Scene2Chunking";
import { Scene3Embeddings } from "./scenes/Scene3Embeddings";
import { Scene4VectorDB } from "./scenes/Scene4VectorDB";
import { Scene5SimilaritySearch } from "./scenes/Scene5SimilaritySearch";
import { Scene6PromptLLM } from "./scenes/Scene6PromptLLM";
import { Scene7Outro } from "./scenes/Scene7Outro";

export const GrovixRagSystemDesign: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#030712" }}>
      {/* Background Layer persistent across whole video */}
      <GridBackground />

      {/* Educator Audio Master Track (Authentic human teacher voiceover) */}
      <Audio src={staticFile("audio/rag_educator_master.wav")} />

      {/* Sequential Scene Presentation */}
      <Series>
        {/* Scene 0: Hook & The 500-page PDF challenge (0 - 540 frames, 18s) */}
        <Series.Sequence durationInFrames={540}>
          <Scene0Hook />
        </Series.Sequence>

        {/* Scene 1: Step 1 Ingestion, Extraction & OCR (540 - 1080 frames, 18s) */}
        <Series.Sequence durationInFrames={540}>
          <Scene1Extraction />
        </Series.Sequence>

        {/* Scene 2: Step 2 Smart Chunking & Overlap (1080 - 1560 frames, 16s) */}
        <Series.Sequence durationInFrames={480}>
          <Scene2Chunking />
        </Series.Sequence>

        {/* Scene 3: Step 3 Vector Embeddings 1536-D (1560 - 2160 frames, 20s) */}
        <Series.Sequence durationInFrames={600}>
          <Scene3Embeddings />
        </Series.Sequence>

        {/* Scene 4: Step 4 Vector Database & HNSW Indexing (2160 - 2460 frames, 10s) */}
        <Series.Sequence durationInFrames={300}>
          <Scene4VectorDB />
        </Series.Sequence>

        {/* Scene 5: Step 5 Cosine Similarity Search & Top-K (2460 - 3060 frames, 20s) */}
        <Series.Sequence durationInFrames={600}>
          <Scene5SimilaritySearch />
        </Series.Sequence>

        {/* Scene 6: Step 6 Prompt Augmentation & LLM Generation (3060 - 3300 frames, 8s) */}
        <Series.Sequence durationInFrames={240}>
          <Scene6PromptLLM />
        </Series.Sequence>

        {/* Scene 7: Full Architecture Recap & Grovix Tech CTA (3300 - 3533 frames, 7.76s) */}
        <Series.Sequence durationInFrames={233}>
          <Scene7Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
