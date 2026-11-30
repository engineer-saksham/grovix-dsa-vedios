// Grovix Tech Design System for RAG Pipeline Masterclass

export const RAG_THEME = {
  bg: "#030712",
  bgCard: "rgba(15, 23, 42, 0.82)",
  bgCardHover: "rgba(30, 41, 59, 0.95)",
  border: "rgba(56, 189, 248, 0.28)",
  borderGlow: "rgba(56, 189, 248, 0.8)",
  
  // Neon Accents
  cyan: "#00f0ff",
  cyanSoft: "#38bdf8",
  blue: "#3b82f6",
  purple: "#a855f7",
  emerald: "#10b981",
  amber: "#f59e0b",
  rose: "#f43f5e",
  
  // Typography
  textWhite: "#f8fafc",
  textMuted: "#94a3b8",
  textDim: "#64748b",
  
  // Brand
  brandName: "GROVIX.TECH",
  brandHandle: "@grovix.tech",
  brandTagline: "ENGINEERING & SYSTEM DESIGN",
};

export const GLOW_STYLE = (color = RAG_THEME.cyan, intensity = 24) => ({
  boxShadow: `0 0 ${intensity}px ${color}44, 0 0 ${intensity * 2}px ${color}22`,
});

export const BORDER_GLOW = (color = RAG_THEME.cyanSoft) => ({
  border: `1.5px solid ${color}`,
  boxShadow: `0 0 15px ${color}33`,
});
