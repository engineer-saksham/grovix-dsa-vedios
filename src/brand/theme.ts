// Grovix Infotech brand system. Saare videos yahin se colors aur sizes lete hain.
export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
};

export const COLORS = {
  bgDark: "#02040a",
  bgNavy: "#0b1b3a",
  cyan: "#00e5ff",
  blue: "#2979ff",
  white: "#f2f7ff",
  muted: "#7f93b5",
  success: "#00ff9d",
  danger: "#ff4d6d",
};

export const GLOW = (color: string, size = 40) =>
  `0 0 ${size}px ${color}, 0 0 ${size * 2}px ${color}55`;

export const BRAND = {
  company: "Grovix Infotech",
};