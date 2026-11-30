import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  Easing,
} from "remotion";

import { PerspectiveGrid } from "../components/motion3d/PerspectiveGrid";
import { Pillar3D, DayPrice } from "../components/motion3d/Pillar3D";
import { LaserPath3D } from "../components/motion3d/LaserPath3D";
import { Marker3D } from "../components/motion3d/Marker3D";
import { ProfitBracket3D } from "../components/motion3d/ProfitBracket3D";
import { HUDOverlay } from "../components/motion3d/HUDOverlay";
import { COLORS } from "../brand/theme";

// Exact illustrative prices for NOVA Technologies matching spoken audio:
// Monday ₹7, Tuesday ₹1, Wednesday ₹5, Thursday ₹3, Friday ₹6, and Next Monday ₹4
export const DAYS_DATA: DayPrice[] = [
  { day: "MON", price: 7, dateStr: "OCT 14" },
  { day: "TUE", price: 1, dateStr: "OCT 15" },
  { day: "WED", price: 5, dateStr: "OCT 16" },
  { day: "THU", price: 3, dateStr: "OCT 17" },
  { day: "FRI", price: 6, dateStr: "OCT 18" },
  { day: "MON 2", price: 4, dateStr: "OCT 21" }, // Spoken: "aur agle Monday: 4 rupees"
];

// 3D Layout Coordinates
const BASE_Y = 1260;
const UNIT_HEIGHT = 44;
const PILLAR_WIDTH = 82;
const PILLAR_DEPTH = 38;
const PILLAR_X = [160, 305, 450, 595, 740, 885];

// Calculate Pillar Top coordinates
const PILLAR_TOPS = DAYS_DATA.map((d, i) => ({
  x: PILLAR_X[i],
  y: BASE_Y - d.price * UNIT_HEIGHT,
}));

// Full Laser Path connecting all 6 pillars
const FULL_LASER_POINTS = PILLAR_TOPS;

// Laser Path points starting from Tuesday (idx 1) -> Wed (2) -> Thu (3) -> Fri (4) -> Mon 2 (5)
const TRADE_LASER_POINTS = [
  PILLAR_TOPS[1], // Tue ₹1
  PILLAR_TOPS[2], // Wed ₹5
  PILLAR_TOPS[3], // Thu ₹3
  PILLAR_TOPS[4], // Fri ₹6
  PILLAR_TOPS[5], // Mon 2 ₹4
];

/**
 * SCENE 1 — THE FINANCIAL WORLD & VOLATILITY (Frames 0 to 585 / 0.0s to 19.5s)
 * - 0:00 - 0:06: Prices moving every second in global markets
 * - 0:06 - 0:10: Prices surge up and suddenly decrease
 * - 0:10 - 0:16: The investor's critical dilemma: When to buy? When to sell?
 * - 0:16 - 0:19.5: Practically visualising the scenario
 */
const Scene1FinancialWorld: React.FC = () => {
  const frame = useCurrentFrame();

  const camFlyZ = interpolate(frame, [0, 585], [-120, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camPitch = interpolate(frame, [0, 585], [24, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Surge and drop curves (frames 180 to 300)
  const surgeProgress = interpolate(frame, [180, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const plungeProgress = interpolate(frame, [240, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Dual Decision Question Cards (frames 300 to 480)
  const cardEntry = interpolate(frame, [300, 335], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  // Warp into quantitative mode (frames 480 to 585)
  const warpZoom = interpolate(frame, [480, 585], [1.0, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, #0d224d 0%, #050d24 50%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={1.3} tiltAngle={58} />

      {/* 3D Floating Market Data Waveform */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `perspective(900px) rotateX(${camPitch}deg) translateZ(${camFlyZ}px) scale(${warpZoom})`,
          transformOrigin: "50% 60%",
        }}
      >
        {/* Animated Ground Rings */}
        {PILLAR_X.map((px, i) => {
          const pulse = 0.5 + 0.5 * Math.sin((frame / 15 + i) * Math.PI);
          return (
            <g key={i}>
              <ellipse
                cx={px}
                cy={BASE_Y}
                rx={50}
                ry={22}
                fill="none"
                stroke={COLORS.cyan}
                strokeWidth={1.5}
                opacity={0.25 + 0.35 * pulse}
                strokeDasharray="4 4"
              />
              <circle
                cx={px}
                cy={BASE_Y}
                r={4}
                fill={COLORS.cyan}
                opacity={0.6 + 0.4 * pulse}
              />
            </g>
          );
        })}

        {/* Dynamic Volatility Curve (Surge Up in Cyan, Plunge Down in Crimson) */}
        {frame >= 180 && frame < 360 && (
          <g>
            {/* Surge Up Path */}
            <path
              d="M 200,1100 Q 350,920 500,820"
              fill="none"
              stroke="#00F0FF"
              strokeWidth={4}
              strokeDasharray={400}
              strokeDashoffset={400 * (1 - surgeProgress)}
              style={{ filter: "drop-shadow(0 0 16px #00F0FF)" }}
            />
            {surgeProgress > 0.8 && (
              <g transform="translate(500, 800)">
                <rect
                  x={-55}
                  y={-28}
                  width={110}
                  height={28}
                  rx={8}
                  fill="rgba(0, 240, 255, 0.15)"
                  stroke="#00F0FF"
                  strokeWidth={1.5}
                />
                <text
                  x={0}
                  y={-9}
                  fill="#00F0FF"
                  fontSize={13}
                  fontWeight={900}
                  textAnchor="middle"
                >
                  ▲ SURGE +38%
                </text>
              </g>
            )}

            {/* Plunge Down Path */}
            {frame >= 240 && (
              <path
                d="M 500,820 Q 680,880 860,1180"
                fill="none"
                stroke="#FF3366"
                strokeWidth={4}
                strokeDasharray={450}
                strokeDashoffset={450 * (1 - plungeProgress)}
                style={{ filter: "drop-shadow(0 0 16px #FF3366)" }}
              />
            )}
            {plungeProgress > 0.8 && (
              <g transform="translate(860, 1205)">
                <rect
                  x={-60}
                  y={0}
                  width={120}
                  height={28}
                  rx={8}
                  fill="rgba(255, 51, 102, 0.18)"
                  stroke="#FF3366"
                  strokeWidth={1.5}
                />
                <text
                  x={0}
                  y={19}
                  fill="#FF3366"
                  fontSize={13}
                  fontWeight={900}
                  textAnchor="middle"
                >
                  ▼ PLUNGE -45%
                </text>
              </g>
            )}
          </g>
        )}
      </svg>

      {/* Floating 3D Dilemma Cards: When to Buy vs When to Sell (frames 300 to 480) */}
      {frame >= 300 && frame < 500 && (
        <div
          style={{
            position: "absolute",
            top: "34%",
            left: "8%",
            right: "8%",
            display: "flex",
            justifyContent: "space-between",
            zIndex: 40,
            opacity: cardEntry,
            transform: `scale(${cardEntry})`,
          }}
        >
          {/* BUY Question Card */}
          <div
            style={{
              width: "46%",
              padding: "24px 20px",
              borderRadius: 20,
              backgroundColor: "rgba(6, 18, 30, 0.94)",
              border: "2px solid #C6F36B",
              boxShadow: "0 0 35px rgba(198, 243, 107, 0.35)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#C6F36B",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 3,
                marginBottom: 8,
              }}
            >
              INVESTOR QUESTION 01
            </div>
            <div
              style={{
                color: "#f2f7ff",
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              KAB BUY KAREIN?
            </div>
            <div
              style={{
                color: "#8FA3C7",
                fontSize: 14,
                marginTop: 8,
                fontWeight: 600,
              }}
            >
              Identify Optimal Floor Entry
            </div>
          </div>

          {/* SELL Question Card */}
          <div
            style={{
              width: "46%",
              padding: "24px 20px",
              borderRadius: 20,
              backgroundColor: "rgba(30, 15, 12, 0.94)",
              border: "2px solid #FFAA70",
              boxShadow: "0 0 35px rgba(255, 170, 112, 0.35)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#FFAA70",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 3,
                marginBottom: 8,
              }}
            >
              INVESTOR QUESTION 02
            </div>
            <div
              style={{
                color: "#f2f7ff",
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              KAB SELL KAREIN?
            </div>
            <div
              style={{
                color: "#8FA3C7",
                fontSize: 14,
                marginTop: 8,
                fontWeight: 600,
              }}
            >
              Identify Maximum Future Exit
            </div>
          </div>
        </div>
      )}

      {/* Center Holographic Title / Transition text (frames 0 to 300) */}
      {frame < 300 && (
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "8%",
            right: "8%",
            textAlign: "center",
            zIndex: 30,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 24px",
              borderRadius: 30,
              backgroundColor: "rgba(0, 229, 255, 0.12)",
              border: `1.5px solid ${COLORS.cyan}`,
              boxShadow: `0 0 35px ${COLORS.cyan}50`,
              marginBottom: 20,
            }}
          >
            <span
              style={{
                color: "#C6F36B",
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 4,
              }}
            >
              ● FINANCIAL MARKETS SIMULATION
            </span>
          </div>

          <div
            style={{
              fontSize: 46,
              fontWeight: 900,
              color: "#f2f7ff",
              letterSpacing: 3,
              lineHeight: 1.2,
              textShadow: `0 0 40px ${COLORS.blue}`,
            }}
          >
            VOLATILITY & TIMING
          </div>

          <div
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: "#8FA3C7",
              marginTop: 14,
              letterSpacing: 2,
            }}
          >
            Every Second Stock Prices Shift Globally
          </div>
        </div>
      )}

      {/* Transition into NOVA Technologies (frames 480 to 585) */}
      {frame >= 480 && (
        <div
          style={{
            position: "absolute",
            top: "38%",
            left: "10%",
            right: "10%",
            textAlign: "center",
            zIndex: 40,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#C6F36B",
              letterSpacing: 4,
              marginBottom: 10,
            }}
          >
            INITIALIZING WORKSTATION...
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 2,
              textShadow: "0 0 30px #00F0FF",
            }}
          >
            PRACTICAL VISUALIZATION
          </div>
        </div>
      )}

      <HUDOverlay
        act="SCENE 1 — THE FINANCIAL WORLD"
        title="Dynamic Price Movements"
        subtitle="Financial markets fluctuate continuously. An investor's fundamental goal is pinpointing the ideal buying and selling moments."
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 2 — NOVA TECHNOLOGIES & SIX 3D STRUCTURES (Frames 585 to 1320 / 19.5s to 44.0s)
 * - 0:19.5 - 0:27: Introducing fictional company NOVA Technologies
 * - 0:27 - 0:31: Six trading sessions prices
 * - 0:31 - 0:41.5: Pillars emerge sequentially in exact audio sync:
 *   - Mon ₹7 (Frame 930 / 31.0s)
 *   - Tue ₹1 (Frame 990 / 33.0s)
 *   - Wed ₹5 (Frame 1035 / 34.5s)
 *   - Thu ₹3 (Frame 1080 / 36.0s)
 *   - Fri ₹6 (Frame 1125 / 37.5s)
 *   - Next Mon ₹4 (Frame 1185 / 39.5s)
 * - 0:41.5 - 0:44: Camera glides to reveal the full 6-day landscape
 */
const Scene2SixStructures: React.FC = () => {
  const frame = useCurrentFrame();

  const camPitch = interpolate(frame, [0, 735], [20, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camPanX = interpolate(frame, [0, 735], [-30, 25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Relative start frames for pillar emergence inside Scene 2:
  // Scene 2 starts at global 585.
  // Mon: global 930 -> relative 345
  // Tue: global 990 -> relative 405
  // Wed: global 1035 -> relative 450
  // Thu: global 1080 -> relative 495
  // Fri: global 1125 -> relative 540
  // Next Mon: global 1185 -> relative 600
  const EMERGE_FRAMES = [345, 405, 450, 495, 540, 600];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, #0d224d 0%, #050d24 50%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={0.8} tiltAngle={58} />

      {/* Introducing NOVA Technologies HUD card (frames 0 to 320) */}
      {frame < 320 && (
        <div
          style={{
            position: "absolute",
            top: "22%",
            left: "8%",
            right: "8%",
            textAlign: "center",
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 22px",
              borderRadius: 24,
              backgroundColor: "rgba(0, 229, 255, 0.12)",
              border: `1.5px solid ${COLORS.cyan}`,
              boxShadow: `0 0 25px ${COLORS.cyan}40`,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                color: "#C6F36B",
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: 4,
              }}
            >
              ● CASE STUDY: ASSET REPLAY
            </span>
          </div>

          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#f2f7ff",
              letterSpacing: 3,
              textShadow: `0 0 35px ${COLORS.blue}`,
            }}
          >
            NOVA TECHNOLOGIES
          </div>

          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#8FA3C7",
              marginTop: 10,
              letterSpacing: 1.5,
            }}
          >
            6-Day Historical Price Analysis
          </div>
        </div>
      )}

      {/* 3D Canvas with 6 Physical Emerging Pillars */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `perspective(1000px) rotateX(${camPitch}deg) translateX(${camPanX}px)`,
          transformOrigin: "50% 65%",
        }}
      >
        {DAYS_DATA.map((d, i) => (
          <Pillar3D
            key={d.day}
            day={d.day}
            price={d.price}
            dateStr={d.dateStr}
            index={i}
            x={PILLAR_X[i]}
            baseY={BASE_Y}
            width={PILLAR_WIDTH}
            depth={PILLAR_DEPTH}
            unitHeight={UNIT_HEIGHT}
            emergeStartFrame={EMERGE_FRAMES[i]}
            isActive={frame >= EMERGE_FRAMES[i]}
          />
        ))}

        {/* Luminous Guide Path connecting tops once all emerged (from frame 640) */}
        {frame >= 640 && (
          <LaserPath3D
            points={FULL_LASER_POINTS}
            startFrame={640}
            duration={70}
            color={COLORS.cyan}
            glowColor="#00e5ff"
          />
        )}
      </svg>

      <HUDOverlay
        act="SCENE 2 — SIX 3D PRICE STRUCTURES"
        title="NOVA Technologies Price Topography"
        subtitle="Mon ₹7 · Tue ₹1 · Wed ₹5 · Thu ₹3 · Fri ₹6 · Next Mon ₹4. Pillar heights correspond accurately to the historical quotes."
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 3 — THE MONDAY DROP & TUESDAY BUYING OPPORTUNITY (Frames 1320 to 1740 / 44.0s to 58.0s)
 * - 0:44 - 0:47: Monday was ₹7
 * - 0:47 - 0:50.5: Tuesday crashed to just ₹1
 * - 0:50.5 - 0:54.5: Potential buying opportunity recognized
 * - 0:54.5 - 0:58: Investor executes BUY order at ₹1 on Tuesday
 */
const Scene3LowestBuyPoint: React.FC = () => {
  const frame = useCurrentFrame();

  // Camera zooms in on Tuesday's coordinate (X=305)
  const camZoom = interpolate(frame, [0, 420], [1.0, 1.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const camShiftX = interpolate(frame, [0, 420], [0, 150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camShiftY = interpolate(frame, [0, 420], [0, -50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Monday to Tuesday Drop indicator (frames 0 to 180)
  const dropProgress = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Relative start for BUY order execution:
  // Spoken at 54.5s -> global 1635 -> relative frame 315
  const buyMarkerStart = 315;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 35% 45%, #0e2a22 0%, #050d24 55%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={0.6} tiltAngle={55} glowColor="#C6F36B" />

      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${camZoom}) translate(${camShiftX}px, ${camShiftY}px)`,
          transformOrigin: "35% 65%",
        }}
      >
        {/* Render 6 Pillars */}
        {DAYS_DATA.map((d, i) => (
          <Pillar3D
            key={d.day}
            day={d.day}
            price={d.price}
            dateStr={d.dateStr}
            index={i}
            x={PILLAR_X[i]}
            baseY={BASE_Y}
            width={PILLAR_WIDTH}
            depth={PILLAR_DEPTH}
            unitHeight={UNIT_HEIGHT}
            emergeStartFrame={0}
            isBuyHighlight={i === 1}
            isActive={i === 0 || i === 1}
          />
        ))}

        {/* Monday to Tuesday Drop Vector Arrow */}
        {dropProgress > 0 && (
          <g>
            <line
              x1={PILLAR_TOPS[0].x}
              y1={PILLAR_TOPS[0].y}
              x2={
                PILLAR_TOPS[0].x +
                (PILLAR_TOPS[1].x - PILLAR_TOPS[0].x) * dropProgress
              }
              y2={
                PILLAR_TOPS[0].y +
                (PILLAR_TOPS[1].y - PILLAR_TOPS[0].y) * dropProgress
              }
              stroke="#FF3366"
              strokeWidth={3.5}
              strokeDasharray="6 4"
              style={{ filter: "drop-shadow(0 0 10px #FF3366)" }}
            />
            {dropProgress > 0.6 && (
              <g
                transform={`translate(${
                  (PILLAR_TOPS[0].x + PILLAR_TOPS[1].x) / 2
                }, ${(PILLAR_TOPS[0].y + PILLAR_TOPS[1].y) / 2 - 25})`}
              >
                <rect
                  x={-65}
                  y={-14}
                  width={130}
                  height={28}
                  rx={8}
                  fill="rgba(255, 51, 102, 0.2)"
                  stroke="#FF3366"
                  strokeWidth={1.5}
                />
                <text
                  x={0}
                  y={5}
                  fill="#FF3366"
                  fontSize={13}
                  fontWeight={900}
                  textAnchor="middle"
                >
                  CRASH: -₹6 (-86%)
                </text>
              </g>
            )}
          </g>
        )}

        {/* Reticle Scan on Tuesday (frame 195 to 315) */}
        {frame >= 195 && frame < buyMarkerStart && (
          <g transform={`translate(${PILLAR_X[1]}, ${PILLAR_TOPS[1].y})`}>
            <circle
              r={35}
              fill="none"
              stroke="#C6F36B"
              strokeWidth={1.5}
              strokeDasharray="8 6"
              opacity={0.8}
              style={{ filter: "drop-shadow(0 0 12px #C6F36B)" }}
            />
            <text
              x={0}
              y={-45}
              fill="#C6F36B"
              fontSize={14}
              fontWeight={900}
              textAnchor="middle"
            >
              SCANNING OPPORTUNITY
            </text>
          </g>
        )}

        {/* 3D BUY Marker Executing at Tuesday ₹1 (relative frame 315) */}
        {frame >= buyMarkerStart && (
          <Marker3D
            type="BUY"
            x={PILLAR_X[1]}
            y={PILLAR_TOPS[1].y}
            price={1}
            dayText="Tuesday"
            startFrame={buyMarkerStart}
          />
        )}
      </svg>

      <HUDOverlay
        act="SCENE 3 — THE BUYING OPPORTUNITY"
        title="Price Drop to ₹1 on Tuesday"
        subtitle="After falling from ₹7 to ₹1, Tuesday offers a major discount. Investor purchases stock at ₹1.00 per share."
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 4 — FUTURE TRAJECTORY SEARCH (Frames 1740 to 2340 / 58.0s to 78.0s)
 * - 0:58 - 1:08: Story doesn't end here; investor must find a future day with higher price
 * - 1:08 - 1:10.5: Wednesday rises to ₹5
 * - 1:10.5 - 1:14: Thursday falls to ₹3
 * - 1:14 - 1:18: Friday surges to ₹6
 */
const Scene4PriceMovement: React.FC = () => {
  const frame = useCurrentFrame();

  const camPanX = interpolate(frame, [0, 600], [50, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZoom = interpolate(frame, [0, 600], [1.14, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Relative audio sync triggers:
  // Scene 4 starts at global 1740.
  // Wed ₹5 spoken at 68.4s -> global 2050 -> relative 310
  // Thu ₹3 spoken at 70.8s -> global 2125 -> relative 385
  // Fri ₹6 spoken at 74.0s -> global 2220 -> relative 480

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, #0d224d 0%, #050d24 50%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={1.0} tiltAngle={58} />

      {/* Future Time Flow Arrow Banner (frames 0 to 280) */}
      {frame < 280 && (
        <div
          style={{
            position: "absolute",
            top: "22%",
            left: "10%",
            right: "10%",
            textAlign: "center",
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 24px",
              borderRadius: 24,
              backgroundColor: "rgba(0, 229, 255, 0.12)",
              border: `1.5px solid ${COLORS.cyan}`,
              boxShadow: `0 0 25px ${COLORS.cyan}40`,
            }}
          >
            <span
              style={{
                color: COLORS.cyan,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              CHRONOLOGICAL FUTURE HORIZON (Day &gt; Tuesday)
            </span>
          </div>
        </div>
      )}

      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${camZoom}) translateX(${camPanX}px)`,
          transformOrigin: "50% 65%",
        }}
      >
        {/* Render 6 Pillars */}
        {DAYS_DATA.map((d, i) => (
          <Pillar3D
            key={d.day}
            day={d.day}
            price={d.price}
            dateStr={d.dateStr}
            index={i}
            x={PILLAR_X[i]}
            baseY={BASE_Y}
            width={PILLAR_WIDTH}
            depth={PILLAR_DEPTH}
            unitHeight={UNIT_HEIGHT}
            emergeStartFrame={0}
            isBuyHighlight={i === 1}
            isSellHighlight={i === 4 && frame >= 480}
            isActive={i >= 1}
          />
        ))}

        {/* Dynamic 3D Laser Path physically traveling forward */}
        <LaserPath3D
          points={TRADE_LASER_POINTS}
          startFrame={300}
          duration={220}
          color={COLORS.cyan}
          glowColor="#00e5ff"
        />

        {/* Persistent Buy Marker Anchored at Tuesday */}
        <Marker3D
          type="BUY"
          x={PILLAR_X[1]}
          y={PILLAR_TOPS[1].y}
          price={1}
          dayText="Tuesday"
          startFrame={0}
        />

        {/* Intermediate Price Reaction Badges */}
        {frame >= 330 && frame < 390 && (
          <g transform={`translate(${PILLAR_X[2]}, ${PILLAR_TOPS[2].y - 95})`}>
            <rect
              x={-55}
              y={-14}
              width={110}
              height={28}
              rx={8}
              fill="rgba(0, 229, 255, 0.18)"
              stroke={COLORS.cyan}
              strokeWidth={1.5}
            />
            <text
              x={0}
              y={5}
              fill={COLORS.cyan}
              fontSize={13}
              fontWeight={900}
              textAnchor="middle"
            >
              WED: ₹5 (+₹4)
            </text>
          </g>
        )}

        {frame >= 395 && frame < 475 && (
          <g transform={`translate(${PILLAR_X[3]}, ${PILLAR_TOPS[3].y - 95})`}>
            <rect
              x={-55}
              y={-14}
              width={110}
              height={28}
              rx={8}
              fill="rgba(255, 170, 112, 0.18)"
              stroke="#FFAA70"
              strokeWidth={1.5}
            />
            <text
              x={0}
              y={5}
              fill="#FFAA70"
              fontSize={13}
              fontWeight={900}
              textAnchor="middle"
            >
              THU: ₹3 (DIP)
            </text>
          </g>
        )}

        {frame >= 480 && (
          <g transform={`translate(${PILLAR_X[4]}, ${PILLAR_TOPS[4].y - 95})`}>
            <rect
              x={-60}
              y={-14}
              width={120}
              height={28}
              rx={8}
              fill="rgba(198, 243, 107, 0.25)"
              stroke="#C6F36B"
              strokeWidth={2}
            />
            <text
              x={0}
              y={5}
              fill="#C6F36B"
              fontSize={14}
              fontWeight={900}
              textAnchor="middle"
            >
              FRI: ₹6 (PEAK!)
            </text>
          </g>
        )}
      </svg>

      <HUDOverlay
        act="SCENE 4 — CHRONOLOGICAL PRICE MOVEMENT"
        title="Tracking The Subsequent Days"
        subtitle="Tuesday ₹1 (Buy) → Wednesday ₹5 → Thursday ₹3 → Friday surges to ₹6. Seeking highest subsequent selling price."
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 5 — SELLING POINT & PROFIT CALCULATION (Frames 2340 to 2790 / 78.0s to 93.0s)
 * - 1:18 - 1:26: Buy on Tuesday at ₹1, Sell on Friday at ₹6
 * - 1:26 - 1:29: Net profit = ₹5 per share
 * - 1:29 - 1:33: ₹1 Buy, ₹6 Sell, ₹5 Profit summary
 */
const Scene5SellingPoint: React.FC = () => {
  const frame = useCurrentFrame();

  const camZoom = interpolate(frame, [0, 450], [1.02, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camShiftX = interpolate(frame, [0, 450], [0, -100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Relative sync:
  // Spoken: "profit hota 5 rupees per share" at 86.2s -> global 2585 -> relative frame 245
  const profitFormulaFrame = 245;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 65% 40%, #2b1d14 0%, #050d24 55%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={0.6} tiltAngle={56} />

      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${camZoom}) translateX(${camShiftX}px)`,
          transformOrigin: "60% 65%",
        }}
      >
        {/* Render 6 Pillars with both Buy and Sell highlighted */}
        {DAYS_DATA.map((d, i) => (
          <Pillar3D
            key={d.day}
            day={d.day}
            price={d.price}
            dateStr={d.dateStr}
            index={i}
            x={PILLAR_X[i]}
            baseY={BASE_Y}
            width={PILLAR_WIDTH}
            depth={PILLAR_DEPTH}
            unitHeight={UNIT_HEIGHT}
            emergeStartFrame={0}
            isBuyHighlight={i === 1}
            isSellHighlight={i === 4}
            isActive={i === 1 || i === 4}
          />
        ))}

        {/* Complete Laser Path */}
        <LaserPath3D
          points={TRADE_LASER_POINTS}
          startFrame={0}
          duration={30}
          color={COLORS.cyan}
          glowColor="#00e5ff"
        />

        {/* Tuesday BUY Marker */}
        <Marker3D
          type="BUY"
          x={PILLAR_X[1]}
          y={PILLAR_TOPS[1].y}
          price={1}
          dayText="Tuesday"
          startFrame={0}
        />

        {/* Friday SELL Marker */}
        <Marker3D
          type="SELL"
          x={PILLAR_X[4]}
          y={PILLAR_TOPS[4].y}
          price={6}
          dayText="Friday"
          startFrame={15}
        />

        {/* Direct Link Line between Tuesday and Friday */}
        <line
          x1={PILLAR_TOPS[1].x}
          y1={PILLAR_TOPS[1].y}
          x2={PILLAR_TOPS[4].x}
          y2={PILLAR_TOPS[4].y}
          stroke="#C6F36B"
          strokeWidth={2.5}
          strokeDasharray="6 6"
          opacity={0.8}
          style={{ filter: "drop-shadow(0 0 12px #C6F36B)" }}
        />

        {/* Profit Bracket Caliper (emerging from frame 180) */}
        {frame >= 180 && (
          <ProfitBracket3D
            buyPoint={PILLAR_TOPS[1]}
            sellPoint={PILLAR_TOPS[4]}
            startFrame={180}
          />
        )}
      </svg>

      <HUDOverlay
        act="SCENE 5 — THE SELLING DECISION"
        title="Locking Friday Exit at ₹6"
        subtitle="Tuesday ₹1 (Buy) paired with Friday ₹6 (Sell) yields ₹5 profit per share. Optimal single transaction executed."
        showTradeCard={frame >= profitFormulaFrame}
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 6 — THE CORE RULE: CHRONOLOGICAL ORDER & CONSTRAINT (Frames 2790 to 3360 / 93.0s to 112.0s)
 * - 1:33 - 1:38: Important concept: investor must buy first, then sell
 * - 1:38 - 1:44: Selling day must strictly come AFTER buying day (Day_sell > Day_buy)
 *   - Mon ₹7 was higher, but cannot be sold because it occurred before Tuesday!
 * - 1:44 - 1:52: Not just finding lowest price, but highest price AFTER lowest buy
 */
const Scene6ChronologicalRule: React.FC = () => {
  const frame = useCurrentFrame();

  const camPullback = interpolate(frame, [0, 570], [1.1, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const camPitch = interpolate(frame, [0, 570], [14, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, #0d2820 0%, #050d24 55%, #02040a 100%)`,
      }}
    >
      <PerspectiveGrid speed={0.4} tiltAngle={58} glowColor="#C6F36B" />

      {/* Floating Algorithmic Law Banner */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "8%",
          right: "8%",
          zIndex: 40,
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: "rgba(6, 14, 30, 0.94)",
            border: "1.5px solid rgba(0, 240, 255, 0.4)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                color: "#C6F36B",
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              CORE CHRONOLOGICAL CONSTRAINT
            </div>
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 900,
                marginTop: 4,
              }}
            >
              BUYING DAY MUST PRECEDE SELLING DAY
            </div>
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              backgroundColor: "rgba(0, 240, 255, 0.15)",
              color: COLORS.cyan,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            i &lt; j (Time Flow)
          </div>
        </div>
      </div>

      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `perspective(1000px) scale(${camPullback}) rotateX(${camPitch}deg)`,
          transformOrigin: "50% 60%",
        }}
      >
        {/* Render 6 Pillars */}
        {DAYS_DATA.map((d, i) => (
          <Pillar3D
            key={d.day}
            day={d.day}
            price={d.price}
            dateStr={d.dateStr}
            index={i}
            x={PILLAR_X[i]}
            baseY={BASE_Y}
            width={PILLAR_WIDTH}
            depth={PILLAR_DEPTH}
            unitHeight={UNIT_HEIGHT}
            emergeStartFrame={0}
            isBuyHighlight={i === 1}
            isSellHighlight={i === 4}
            isActive={true}
          />
        ))}

        {/* Laser Path */}
        <LaserPath3D
          points={TRADE_LASER_POINTS}
          startFrame={0}
          duration={10}
          color={COLORS.cyan}
          glowColor="#00e5ff"
        />

        {/* 3D Profit Segment */}
        <ProfitBracket3D
          buyPoint={PILLAR_TOPS[1]}
          sellPoint={PILLAR_TOPS[4]}
          startFrame={0}
        />

        {/* Monday ₹7 Forbidden Tag: Cannot sell before buying! */}
        <g transform={`translate(${PILLAR_X[0]}, ${PILLAR_TOPS[0].y - 95})`}>
          <rect
            x={-68}
            y={-16}
            width={136}
            height={32}
            rx={8}
            fill="rgba(255, 51, 102, 0.25)"
            stroke="#FF3366"
            strokeWidth={1.5}
            style={{ filter: "drop-shadow(0 0 15px rgba(255,51,102,0.6))" }}
          />
          <text
            x={0}
            y={5}
            fill="#FF3366"
            fontSize={12}
            fontWeight={900}
            textAnchor="middle"
          >
            ❌ CANNOT SELL (PAST)
          </text>
        </g>

        {/* Markers */}
        <Marker3D
          type="BUY"
          x={PILLAR_X[1]}
          y={PILLAR_TOPS[1].y}
          price={1}
          dayText="Tuesday"
          startFrame={0}
        />
        <Marker3D
          type="SELL"
          x={PILLAR_X[4]}
          y={PILLAR_TOPS[4].y}
          price={6}
          dayText="Friday"
          startFrame={0}
        />
      </svg>

      <HUDOverlay
        act="SCENE 6 — THE TIME CONSTRAINT"
        title="Chronological Order: Buy First, Then Sell"
        subtitle="You cannot sell on Monday (₹7) if you bought on Tuesday (₹1). The algorithm searches for highest price appearing strictly after the buy point."
        showTradeCard={false}
      />
    </AbsoluteFill>
  );
};

/**
 * SCENE 7 — COMPUTER SCIENCE CONNECTION & GROVIX OUTRO (Frames 3360 to 3690 / 112.0s to 123.0s)
 * - 1:52 - 1:58: Best Time to Buy and Sell Stock (LeetCode 121)
 * - 1:58 - 2:00: Grovix.tech
 * - 2:00 - 2:03: Think. Code. Master.
 */
const Scene7ComputerScienceAndOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Part 1: CS Connection (frames 0 to 180 / 112.0s to 118.0s)
  // Part 2: Brand Outro (frames 180 to 330 / 118.0s to 123.0s)

  const csFadeOut = interpolate(frame, [170, 195], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroFadeIn = interpolate(frame, [185, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const thinkFade = interpolate(frame, [225, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const codeFade = interpolate(frame, [250, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterFade = interpolate(frame, [275, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* PART 1: COMPUTER SCIENCE REVEAL */}
      {frame < 200 && (
        <AbsoluteFill
          style={{
            opacity: csFadeOut,
            justifyContent: "center",
            alignItems: "center",
            background: `radial-gradient(circle at 50% 40%, #0d224d 0%, #02040a 80%)`,
          }}
        >
          <PerspectiveGrid speed={0.3} tiltAngle={58} />

          <div
            style={{
              textAlign: "center",
              zIndex: 30,
              padding: "0 60px",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "8px 24px",
                borderRadius: 24,
                backgroundColor: "rgba(0, 229, 255, 0.15)",
                border: `1.5px solid ${COLORS.cyan}`,
                boxShadow: `0 0 25px ${COLORS.cyan}40`,
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  color: "#C6F36B",
                  fontSize: 14,
                  fontWeight: 900,
                  letterSpacing: 4,
                }}
              >
                ● DATA STRUCTURES &amp; ALGORITHMS
              </span>
            </div>

            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#f2f7ff",
                letterSpacing: 2,
                lineHeight: 1.2,
                textShadow: `0 0 45px ${COLORS.blue}`,
              }}
            >
              BEST TIME TO BUY AND SELL STOCK
            </div>

            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.cyan,
                marginTop: 16,
                letterSpacing: 2,
              }}
            >
              LeetCode #121 • Single Pass Greedy Strategy
            </div>

            <div
              style={{
                marginTop: 30,
                padding: "16px 28px",
                borderRadius: 16,
                backgroundColor: "rgba(6, 14, 32, 0.9)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                display: "inline-block",
                color: "#8FA3C7",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Time Complexity: O(N) · Auxiliary Space: O(1)
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PART 2: GROVIX BRAND OUTRO */}
      {frame >= 180 && (
        <AbsoluteFill
          style={{
            opacity: outroFadeIn,
            justifyContent: "center",
            alignItems: "center",
            fontFamily: "'Segoe UI', Roboto, sans-serif",
            background: `radial-gradient(circle at 50% 50%, ${COLORS.blue}25 0%, #02040a 75%)`,
          }}
        >
          <div style={{ textAlign: "center", zIndex: 20 }}>
            <div
              style={{
                color: "#8FA3C7",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 8,
                marginBottom: 24,
              }}
            >
              GROVIX INFOTECH
            </div>

            {/* Glowing 3D Neon Badge: GROVIX.TECH */}
            <div
              style={{
                padding: "26px 54px",
                borderRadius: 24,
                backgroundColor: "rgba(6, 14, 32, 0.95)",
                border: "2.5px solid #C6F36B",
                boxShadow:
                  "0 0 70px rgba(198, 243, 107, 0.4), inset 0 0 25px rgba(198, 243, 107, 0.2)",
                display: "inline-block",
                marginBottom: 45,
              }}
            >
              <span
                style={{
                  color: "#C6F36B",
                  fontSize: 66,
                  fontWeight: 900,
                  letterSpacing: 5,
                  textShadow: "0 0 25px rgba(198, 243, 107, 0.8)",
                }}
              >
                GROVIX.TECH
              </span>
            </div>

            {/* Think. Code. Master. */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 28,
                fontSize: 40,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              <span style={{ color: "#9A8BFF", opacity: thinkFade }}>
                Think.
              </span>
              <span style={{ color: "#FFAA70", opacity: codeFade }}>
                Code.
              </span>
              <span style={{ color: "#C6F36B", opacity: masterFade }}>
                Master.
              </span>
            </div>

            <div
              style={{
                color: "#8FA3C7",
                fontSize: 20,
                marginTop: 44,
                letterSpacing: 2,
                fontWeight: 600,
              }}
            >
              3D Motion-Graphics &amp; Real-World Algorithms
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const BestTimeToBuyStock: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* Master Voiceover Audio Track (Approved ElevenLabs Asset: 2:01.97 duration) */}
      <Audio src={staticFile("voiceover.mp3")} volume={1.0} />

      {/* Subtle Background Technology Music (Low Volume, strictly under dialogue) */}
      <Audio src={staticFile("tech-bgm.wav")} volume={0.015} />

      {/* Subtle Sound Effects at Synchronized Critical Triggers */}
      {/* Tuesday BUY Ping (at global frame 1635 / 54.5s) */}
      <Sequence from={1635} durationInFrames={35}>
        <Audio src={staticFile("audio/buy_ping.wav")} volume={0.2} />
      </Sequence>

      {/* Trajectory Ticks as Laser advances */}
      <Sequence from={2050} durationInFrames={15}>
        <Audio src={staticFile("audio/tick.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={2125} durationInFrames={15}>
        <Audio src={staticFile("audio/tick.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={2220} durationInFrames={15}>
        <Audio src={staticFile("audio/tick.wav")} volume={0.15} />
      </Sequence>

      {/* Friday SELL Ping (at global frame 2360 / 78.7s) */}
      <Sequence from={2360} durationInFrames={40}>
        <Audio src={staticFile("audio/sell_ping.wav")} volume={0.22} />
      </Sequence>

      {/* Caliper Calculation Lock Ping (at global frame 2585 / 86.2s) */}
      <Sequence from={2585} durationInFrames={35}>
        <Audio src={staticFile("audio/buy_ping.wav")} volume={0.18} />
      </Sequence>

      {/* SCENE SEQUENCES IN 3D MOTION GRAPHICS (3690 frames total = 123.0s) */}

      {/* Scene 1: The Financial World & Market Volatility (0 to 585 / 0.0s to 19.5s) */}
      <Sequence from={0} durationInFrames={585}>
        <Scene1FinancialWorld />
      </Sequence>

      {/* Scene 2: NOVA Technologies & Six Price Structures Emerge (585 to 1320 / 19.5s to 44.0s) */}
      <Sequence from={585} durationInFrames={735}>
        <Scene2SixStructures />
      </Sequence>

      {/* Scene 3: The Drop to ₹1 & Tuesday Buying Opportunity (1320 to 1740 / 44.0s to 58.0s) */}
      <Sequence from={1320} durationInFrames={420}>
        <Scene3LowestBuyPoint />
      </Sequence>

      {/* Scene 4: Future Chronological Search (1740 to 2340 / 58.0s to 78.0s) */}
      <Sequence from={1740} durationInFrames={600}>
        <Scene4PriceMovement />
      </Sequence>

      {/* Scene 5: Selling Decision & Profit Spread (2340 to 2790 / 78.0s to 93.0s) */}
      <Sequence from={2340} durationInFrames={450}>
        <Scene5SellingPoint />
      </Sequence>

      {/* Scene 6: Chronological Constraint & Algorithm Law (2790 to 3360 / 93.0s to 112.0s) */}
      <Sequence from={2790} durationInFrames={570}>
        <Scene6ChronologicalRule />
      </Sequence>

      {/* Scene 7: Computer Science Connection & Grovix Outro (3360 to 3690 / 112.0s to 123.0s) */}
      <Sequence from={3360} durationInFrames={330}>
        <Scene7ComputerScienceAndOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
