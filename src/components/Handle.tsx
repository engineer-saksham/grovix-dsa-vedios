// File: src/components/Handle.tsx
import React from "react";
import { loadFont } from "@remotion/google-fonts/BebasNeue";

const { fontFamily } = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const Handle: React.FC<{ text: string; fontSize: number }> = ({
  text,
  fontSize,
}) => {
  return (
    <span
      style={{
        fontFamily,
        fontSize,
        color: "#ffffff",
        textTransform: "uppercase",
        letterSpacing: 1,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
};