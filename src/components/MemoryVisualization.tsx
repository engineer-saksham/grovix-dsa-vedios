import React from "react";
import {
  interpolate,
  useCurrentFrame,
} from "remotion";

type MemoryVisualizationProps = {
  startFrame?: number;
  mode?: "both" | "127" | "128";
  sharedArrowFrame?: [number, number];
  sharedResultFrame?: number;
  separateObjectsFrame?: [number, number];
  separateResultFrame?: number;
};

const MemoryVisualization: React.FC<MemoryVisualizationProps> = ({
  startFrame = 0,
  mode = "both",
  sharedArrowFrame = [10, 40],
  sharedResultFrame = 40,
  separateObjectsFrame = [65, 100],
  separateResultFrame = 100,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const sharedProgress = interpolate(
    localFrame,
    sharedArrowFrame,
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sharedResultOpacity = interpolate(
    localFrame,
    [sharedResultFrame - 8, sharedResultFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const separateProgress = interpolate(
    localFrame,
    separateObjectsFrame,
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const separateResultOpacity = interpolate(
    localFrame,
    [separateResultFrame - 8, separateResultFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sharedOpacity = interpolate(
    localFrame,
    [5, 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const separateOpacity = mode === "128"
    ? interpolate(localFrame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(localFrame, [60, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#1B232D",
    border: "1px solid rgba(245,243,235,0.13)",
    borderRadius: 22,
    padding: mode === "both" ? 25 : 32,
    boxShadow: "0 15px 45px rgba(0,0,0,0.3)",
  };

  const variableStyle: React.CSSProperties = {
    backgroundColor: "#26313B",
    border: "1px solid rgba(245,243,235,0.12)",
    borderRadius: 14,
    padding: mode === "both" ? "18px 10px" : "22px 14px",
    textAlign: "center",
    flex: 1,
  };

  const objectStyle: React.CSSProperties = {
    backgroundColor: "#303047",
    border: "1px solid #9A8BFF",
    borderRadius: 16,
    padding: mode === "both" ? 18 : 24,
    textAlign: "center",
    color: "#F5F3EB",
    boxShadow: "0 0 25px rgba(154,139,255,0.18)",
  };

  const renderCase127 = () => (
    <div
      style={{
        ...cardStyle,
        opacity: sharedOpacity,
        transform: `translateY(${(1 - sharedOpacity) * 20}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: "#C6F36B",
            fontSize: mode === "127" ? 19 : 17,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          CASE 01 / SHARED CACHE
        </div>
        <div
          style={{
            backgroundColor: "rgba(198, 243, 107, 0.15)",
            border: "1px solid #C6F36B",
            padding: "5px 14px",
            borderRadius: 20,
            color: "#C6F36B",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          -128 TO +127 GUARANTEED
        </div>
      </div>

      <div
        style={{
          fontSize: mode === "127" ? 34 : 29,
          fontWeight: 800,
          color: "#F5F3EB",
          marginTop: 14,
        }}
      >
        Integer 127
      </div>

      <div style={{ display: "flex", gap: 18, marginTop: mode === "127" ? 34 : 28 }}>
        {["a", "b"].map((name) => (
          <div key={name} style={variableStyle}>
            <div style={{ color: "#87919B", fontSize: mode === "127" ? 18 : 17 }}>
              VARIABLE REFERENCE
            </div>
            <div
              style={{
                color: "#F5F3EB",
                fontSize: mode === "127" ? 36 : 30,
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              Integer {name}
            </div>
            <div style={{ color: "#C6F36B", fontSize: mode === "127" ? 26 : 23, marginTop: 4 }}>
              = 127
            </div>
          </div>
        ))}
      </div>

      {/* Animated reference arrows pointing to shared object */}
      <svg
        viewBox="0 0 600 110"
        width="100%"
        style={{ display: "block", marginTop: mode === "127" ? 16 : 8 }}
      >
        <defs>
          <marker
            id="shared-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="#C6F36B" strokeWidth="1.5" />
          </marker>
        </defs>

        <path
          d="M150 10 L150 55 L300 55 L300 95"
          fill="none"
          stroke="#C6F36B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - sharedProgress)}
          markerEnd="url(#shared-arrow)"
        />

        <path
          d="M450 10 L450 55 L300 55"
          fill="none"
          stroke="#C6F36B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - sharedProgress)}
        />
      </svg>

      <div
        style={{
          ...objectStyle,
          borderColor: "#C6F36B",
          boxShadow: "0 0 32px rgba(198,243,107,0.22)",
          maxWidth: mode === "127" ? 360 : 300,
          margin: "0 auto",
          opacity: sharedProgress,
          transform: `scale(${0.9 + sharedProgress * 0.1})`,
        }}
      >
        <div style={{ fontSize: mode === "127" ? 16 : 15, color: "#87919B", letterSpacing: 1.5 }}>
          INTEGER CACHE (INTERNAL POOL)
        </div>
        <div
          style={{
            fontSize: mode === "127" ? 52 : 42,
            fontWeight: 900,
            color: "#C6F36B",
            marginTop: 8,
          }}
        >
          127
        </div>
        <div style={{ fontSize: mode === "127" ? 17 : 15, marginTop: 8, color: "#F5F3EB" }}>
          Single Cached Instance
        </div>
      </div>

      <div
        style={{
          marginTop: mode === "127" ? 28 : 22,
          padding: "16px 20px",
          borderRadius: 14,
          backgroundColor: "rgba(198,243,107,0.12)",
          border: "1px solid rgba(198,243,107,0.3)",
          textAlign: "center",
          color: "#C6F36B",
          fontWeight: 800,
          fontSize: mode === "127" ? 28 : 22,
          opacity: sharedResultOpacity,
          transform: `translateY(${(1 - sharedResultOpacity) * 10}px)`,
        }}
      >
        a == b → true &nbsp;(Same Object Reference)
      </div>
    </div>
  );

  const renderCase128 = () => (
    <div
      style={{
        ...cardStyle,
        opacity: separateOpacity,
        transform: `translateY(${(1 - separateOpacity) * 20}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: "#9A8BFF",
            fontSize: mode === "128" ? 19 : 17,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          CASE 02 / TYPICAL JVM
        </div>
        <div
          style={{
            backgroundColor: "rgba(255, 170, 112, 0.15)",
            border: "1px solid #FFAA70",
            padding: "5px 14px",
            borderRadius: 20,
            color: "#FFAA70",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          OUTSIDE DEFAULT CACHE RANGE
        </div>
      </div>

      <div
        style={{
          fontSize: mode === "128" ? 34 : 29,
          fontWeight: 800,
          color: "#F5F3EB",
          marginTop: 14,
        }}
      >
        Integer 128
      </div>

      <div style={{ display: "flex", gap: 20, marginTop: mode === "128" ? 32 : 28 }}>
        {["x", "y"].map((name, index) => (
          <div key={name} style={{ ...variableStyle }}>
            <div style={{ color: "#87919B", fontSize: mode === "128" ? 18 : 17 }}>
              VARIABLE REFERENCE
            </div>
            <div
              style={{
                color: "#F5F3EB",
                fontSize: mode === "128" ? 36 : 30,
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              Integer {name}
            </div>
            <div style={{ color: "#FFAA70", fontSize: mode === "128" ? 26 : 23, marginTop: 4 }}>
              = 128
            </div>

            <div
              style={{
                color: "#9A8BFF",
                fontSize: 26,
                marginTop: 12,
                opacity: separateProgress,
              }}
            >
              ↓
            </div>

            <div
              style={{
                ...objectStyle,
                marginTop: 10,
                opacity: separateProgress,
                transform: `scale(${0.9 + separateProgress * 0.1})`,
              }}
            >
              <div style={{ fontSize: 14, color: "#B8ADFF", letterSpacing: 1 }}>
                HEAP OBJECT {index === 0 ? "A (0x1A4)" : "B (0x7F2)"}
              </div>
              <div
                style={{
                  fontSize: mode === "128" ? 36 : 28,
                  color: "#C6F36B",
                  fontWeight: 900,
                  marginTop: 8,
                }}
              >
                128
              </div>
              <div style={{ fontSize: 13, color: "#87919B", marginTop: 4 }}>
                Distinct Memory Address
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: mode === "128" ? 28 : 22,
          padding: "16px 20px",
          borderRadius: 14,
          backgroundColor: "rgba(255, 170, 112, 0.12)",
          border: "1px solid rgba(255, 170, 112, 0.3)",
          textAlign: "center",
          color: "#FFAA70",
          fontWeight: 800,
          fontSize: mode === "128" ? 28 : 22,
          opacity: separateResultOpacity,
          transform: `translateY(${(1 - separateResultOpacity) * 10}px)`,
        }}
      >
        x == y → false &nbsp;(Different Heap Objects)
      </div>

      <div
        style={{
          textAlign: "center",
          color: "#C6F36B",
          fontSize: mode === "128" ? 24 : 19,
          fontWeight: 700,
          marginTop: 14,
          opacity: separateResultOpacity,
        }}
      >
        x.equals(y) → true &nbsp;(Compares Primitive Values)
      </div>
    </div>
  );

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 25,
        fontFamily: "Arial, sans-serif",
      }}
    >
      {(mode === "both" || mode === "127") && renderCase127()}
      {(mode === "both" || mode === "128") && renderCase128()}
    </div>
  );
};

export default MemoryVisualization;
