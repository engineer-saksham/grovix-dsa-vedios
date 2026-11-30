import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  Video,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/RozhaOne";
import { RosePetals } from "../components/deeksha/RosePetals";
import { DivineRays } from "../components/deeksha/DivineRays";
import { GoldenSparks } from "../components/deeksha/GoldenSparks";
import { DeekshaSubtitles } from "../components/deeksha/DeekshaSubtitles";

const { fontFamily } = loadFont();

export const GarimaDeekshaTribute: React.FC = () => {
  const frame = useCurrentFrame();

  // Helper for crossfades between scenes
  const crossfade = (start: number, inDuration: number, outStart: number, outDuration: number) => {
    const fadeIn = interpolate(frame, [start, start + inDuration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(frame, [outStart, outStart + outDuration], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.min(fadeIn, fadeOut);
  };

  // Scene 1: Heaven Gates Opening (0 - 180)
  const opScene1 = crossfade(0, 1, 160, 20);

  // Scene 2: Dada ji standing in heaven (160 - 460)
  const opScene2 = crossfade(160, 20, 440, 20);
  const zoomScene2 = interpolate(frame, [160, 460], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 3: Nostalgic photo frame of Dada ji's authentic photo (440 - 720)
  const opScene3 = crossfade(440, 20, 700, 20);
  const zoomScene3 = interpolate(frame, [440, 720], [0.98, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 4A: Garima's authentic photo (700 - 860)
  const opScene4A = crossfade(700, 20, 840, 20);
  const zoomScene4A = interpolate(frame, [700, 860], [0.98, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 4B: Garima in Temple Mandap (840 - 1240)
  const opScene4B = crossfade(840, 20, 1220, 20);
  const panScene4B = interpolate(frame, [840, 1240], [0, -30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomScene4B = interpolate(frame, [840, 1240], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 5: Shir Par Haath - Divine Paternal Blessing (1220 - 1710)
  const opScene5 = crossfade(1220, 20, 1690, 20);
  const zoomScene5 = interpolate(frame, [1220, 1710], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 6: Sacred Lotus Ascension & Eternal Blessing (1690 - 2270)
  const opScene6 = crossfade(1690, 20, 2250, 20);
  const zoomScene6 = interpolate(frame, [1690, 2270], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panScene6 = interpolate(frame, [1690, 2270], [0, -25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 7: Devotional Finale Card (2250 - 2460)
  const opScene7 = crossfade(2250, 20, 2445, 15);
  const zoomScene7 = interpolate(frame, [2250, 2460], [1.04, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      {/* 1. Full Audio Track */}
      <Audio src={staticFile("audio/garima_deeksha_audio.mp3")} />

      {/* 2. Visual Layer Stack */}

      {/* SCENE 1: Heaven Gates Opening Video */}
      {opScene1 > 0 && (
        <AbsoluteFill style={{ opacity: opScene1 }}>
          <Video
            src={staticFile("video/heaven_intro.mp4")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {/* Opening Top Sacred Badge */}
          <div
            style={{
              position: "absolute",
              top: "140px",
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              opacity: interpolate(frame, [15, 45], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: "26px",
                color: "#FFE082",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textShadow: "0 0 15px rgba(255, 215, 0, 0.8)",
              }}
            >
              ॥ ॐ अर्हं नमः ॥
            </div>
            <div
              style={{
                fontFamily,
                fontSize: "48px",
                color: "#FFFFFF",
                fontWeight: 700,
                textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 0 30px rgba(255, 215, 0, 0.6)",
              }}
            >
              मुमुक्षु गरिमा
            </div>
            <div
              style={{
                fontSize: "22px",
                color: "#FDE68A",
                letterSpacing: "2px",
                background: "rgba(0,0,0,0.4)",
                padding: "6px 20px",
                borderRadius: "20px",
                border: "1px solid rgba(253, 230, 138, 0.4)",
              }}
            >
              पावन दीक्षा महोत्सव • दादाजी का आशीर्वाद
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 2: Dada ji standing in heaven */}
      {opScene2 > 0 && (
        <AbsoluteFill
          style={{
            opacity: opScene2,
            transform: `scale(${zoomScene2})`,
          }}
        >
          <Img
            src={staticFile("images/deeksha/scene1_dada_heaven.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 3: Dada ji's authentic photo in royal gold memory frame */}
      {opScene3 > 0 && (
        <AbsoluteFill style={{ opacity: opScene3 }}>
          {/* Blurred Background with golden ambience */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <Img
              src={staticFile("images/deeksha/scene1_dada_heaven.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(28px) brightness(0.65)",
                transform: "scale(1.15)",
              }}
            />
          </div>

          {/* Golden Framed Authentic Portrait */}
          <div
            style={{
              position: "absolute",
              top: "200px",
              left: "50%",
              transform: `translateX(-50%) scale(${zoomScene3})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                fontFamily,
                fontSize: "30px",
                color: "#FFE57F",
                letterSpacing: "3px",
                marginBottom: "20px",
                textShadow: "0 0 20px rgba(255, 215, 0, 0.9)",
                background: "rgba(30, 15, 5, 0.7)",
                padding: "8px 30px",
                borderRadius: "30px",
                border: "1.5px solid rgba(255, 215, 0, 0.5)",
              }}
            >
              अविस्मरणीय यादें • पूज्य दादाजी
            </div>

            {/* Photo Card Container */}
            <div
              style={{
                width: "680px",
                height: "900px",
                borderRadius: "36px",
                padding: "16px",
                background: "linear-gradient(135deg, #FFDF73 0%, #D4AF37 35%, #8B6508 70%, #FFE082 100%)",
                boxShadow:
                  "0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(255, 215, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.6)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "2px solid rgba(255, 255, 255, 0.4)",
                  position: "relative",
                }}
              >
                <Img
                  src={staticFile("images/deeksha/dada_ji.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 70%, rgba(0,0,0,0.6) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 4A: Garima's authentic portrait in divine frame */}
      {opScene4A > 0 && (
        <AbsoluteFill style={{ opacity: opScene4A }}>
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <Img
              src={staticFile("images/deeksha/scene2_garima_mandap.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(25px) brightness(0.65)",
                transform: "scale(1.15)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: "200px",
              left: "50%",
              transform: `translateX(-50%) scale(${zoomScene4A})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: "30px",
                color: "#FFE57F",
                letterSpacing: "3px",
                marginBottom: "20px",
                textShadow: "0 0 20px rgba(255, 215, 0, 0.9)",
                background: "rgba(40, 10, 10, 0.75)",
                padding: "8px 30px",
                borderRadius: "30px",
                border: "1.5px solid rgba(255, 215, 0, 0.5)",
              }}
            >
              मुमुक्षु गरिमा • संयम का संकल्प
            </div>

            <div
              style={{
                width: "680px",
                height: "900px",
                borderRadius: "36px",
                padding: "16px",
                background: "linear-gradient(135deg, #FFDF73 0%, #D4AF37 35%, #991B1B 70%, #FFE082 100%)",
                boxShadow:
                  "0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(239, 68, 68, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.6)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "2px solid rgba(255, 255, 255, 0.4)",
                }}
              >
                <Img
                  src={staticFile("images/deeksha/garima.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 4B: Garima in Temple Mandap */}
      {opScene4B > 0 && (
        <AbsoluteFill
          style={{
            opacity: opScene4B,
            transform: `scale(${zoomScene4B}) translateY(${panScene4B}px)`,
          }}
        >
          <Img
            src={staticFile("images/deeksha/scene2_garima_mandap.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 5: Paternal Blessing - Shir Par Haath */}
      {opScene5 > 0 && (
        <AbsoluteFill
          style={{
            opacity: opScene5,
            transform: `scale(${zoomScene5})`,
          }}
        >
          <Img
            src={staticFile("images/deeksha/scene3_dada_blessing.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 6: Sacred Lotus Ascension & Eternal Blessing */}
      {opScene6 > 0 && (
        <AbsoluteFill
          style={{
            opacity: opScene6,
            transform: `scale(${zoomScene6}) translateY(${panScene6}px)`,
          }}
        >
          <Img
            src={staticFile("images/deeksha/scene4_eternal_blessing.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 7: Devotional Climax Outro */}
      {opScene7 > 0 && (
        <AbsoluteFill
          style={{
            opacity: opScene7,
            transform: `scale(${zoomScene7})`,
          }}
        >
          <Img
            src={staticFile("images/deeksha/scene4_eternal_blessing.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.85) contrast(1.05)",
            }}
          />

          {/* Grand Devotional Blessing Card Overlay */}
          <div
            style={{
              position: "absolute",
              top: "220px",
              left: "60px",
              right: "60px",
              background: "linear-gradient(180deg, rgba(30, 15, 5, 0.85) 0%, rgba(15, 5, 2, 0.94) 100%)",
              backdropFilter: "blur(18px)",
              border: "2px solid rgba(255, 215, 0, 0.7)",
              borderRadius: "40px",
              padding: "45px 35px",
              textAlign: "center",
              boxShadow: "0 25px 60px rgba(0,0,0,0.85), 0 0 50px rgba(255, 215, 0, 0.4)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: "36px",
                color: "#FFE57F",
                letterSpacing: "4px",
                textShadow: "0 0 20px rgba(255, 215, 0, 0.8)",
              }}
            >
              ॥ ॐ नमः सिद्धेभ्यः ॥
            </div>

            <div
              style={{
                width: "280px",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #FFD700, transparent)",
                margin: "5px 0",
              }}
            />

            <div
              style={{
                fontFamily,
                fontSize: "52px",
                color: "#FFFFFF",
                fontWeight: 700,
                lineHeight: "1.25",
                textShadow: "0 4px 15px rgba(0,0,0,0.8)",
              }}
            >
              सदा आशीर्वाद
            </div>

            <div
              style={{
                fontFamily,
                fontSize: "38px",
                color: "#FFE082",
                fontWeight: 600,
                letterSpacing: "2px",
              }}
            >
              — पूज्य दादाजी —
            </div>

            <div
              style={{
                marginTop: "10px",
                fontSize: "26px",
                color: "#FDE68A",
                lineHeight: "1.5",
                fontFamily,
                maxWidth: "600px",
              }}
            >
              "तेरा संयम धर्म अमर रहे,
              <br />
              मोक्ष मार्ग पर निरंतर आगे बढ़ती रहो।"
            </div>

            <div
              style={{
                marginTop: "15px",
                padding: "10px 32px",
                borderRadius: "25px",
                background: "linear-gradient(135deg, rgba(239, 68, 68, 0.4), rgba(245, 158, 11, 0.4))",
                border: "1px solid rgba(255, 215, 0, 0.6)",
                fontSize: "24px",
                color: "#FFF",
                letterSpacing: "2px",
                fontFamily,
              }}
            >
              मुमुक्षु गरिमा • पावन दीक्षा
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 3. Global Atmospheric Effects */}

      {/* Pulsing Divine Golden Volumetric Rays */}
      <DivineRays opacity={0.45} />

      {/* Floating Golden Sparks / Sacred Dust */}
      <GoldenSparks count={40} opacity={0.75} />

      {/* Soft Falling Rose Petals Shower */}
      <RosePetals count={26} opacity={0.82} />

      {/* Subtle Vignette for Cinema Depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, 0.35) 75%, rgba(0, 0, 0, 0.75) 100%)",
          pointerEvents: "none",
          zIndex: 40,
        }}
      />

      {/* Synchronized Hindi Devanagari Subtitles */}
      <DeekshaSubtitles />
    </AbsoluteFill>
  );
};
