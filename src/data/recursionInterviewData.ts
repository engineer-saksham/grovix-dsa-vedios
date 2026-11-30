export type TextSegment = {
  text: string;
  color?: string; // If undefined, defaults to white (#FFFFFF)
};

export type LineData = {
  segments: TextSegment[];
  paragraphGap?: boolean; // Add spacing before this line
};

export type InterviewSection = {
  id: string;
  speaker: "interviewer" | "candidate1" | "candidate2";
  label: string;
  lines: LineData[];
};

export const COLORS = {
  bg: "#000000",
  text: "#FFFFFF",
  label: "#9A9A9A",
  pink: "#F05AA6",
  cyan: "#20C5D8",
  green: "#43D65B",
  purple: "#A855F7",
  orange: "#F59E42",
  brandingBraces: "#43D65B",
  brandingText: "#888888",
};

export const RECURSION_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [
          { text: "What is " },
          { text: "recursion", color: COLORS.pink },
          { text: "?" },
        ],
      },
    ],
  },

  // SECTION 2 – CANDIDATE 1
  {
    id: "sec2-candidate1",
    speaker: "candidate1",
    label: "Candidate 1:",
    lines: [
      {
        segments: [
          { text: "A function " },
          { text: "calling itself", color: COLORS.cyan },
          { text: "." },
        ],
      },
    ],
  },

  // SECTION 3 – CANDIDATE 2
  {
    id: "sec3-candidate2",
    speaker: "candidate2",
    label: "Candidate 2:",
    lines: [
      {
        segments: [
          { text: "Recursion", color: COLORS.green },
          { text: " isn't about" },
        ],
      },
      {
        segments: [
          { text: "a function " },
          { text: "calling itself", color: COLORS.cyan },
          { text: "." },
        ],
      },
      {
        paragraphGap: true,
        segments: [
          { text: "It's about " },
          { text: "reducing a problem", color: COLORS.purple },
        ],
      },
      {
        segments: [
          { text: "until the " },
          { text: "simplest version", color: COLORS.orange },
        ],
      },
      {
        segments: [
          { text: "can solve the " },
          { text: "rest", color: COLORS.pink },
          { text: "." },
        ],
      },
    ],
  },

  // SECTION 4 – INTERVIEWER REACTION
  {
    id: "sec4-interviewer-reaction",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [
          { text: "..." },
          { text: "Wait.", color: COLORS.pink },
          { text: " Who taught you" },
        ],
      },
      {
        segments: [
          { text: "to " },
          { text: "explain", color: COLORS.pink },
          { text: " it like that?" },
        ],
      },
    ],
  },
];
