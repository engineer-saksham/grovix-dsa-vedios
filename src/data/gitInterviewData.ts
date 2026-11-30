export type TextSegment = {
  text: string;
  color?: string; // If undefined, defaults to white (#FFFFFF)
};

export type LineData = {
  segments: TextSegment[];
  paragraphGap?: boolean;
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

export const GIT_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [
          { text: "What is " },
          { text: "Git", color: COLORS.pink },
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
          { text: "A " },
          { text: "version control", color: COLORS.cyan },
          { text: " system." },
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
          { text: "Git is basically giving your code" },
        ],
      },
      {
        segments: [
          { text: "a " },
          { text: "memory", color: COLORS.green },
          { text: "." },
        ],
      },
      {
        paragraphGap: true,
        segments: [
          { text: "It remembers:" },
        ],
      },
      {
        segments: [
          { text: "what changed", color: COLORS.cyan },
          { text: "," },
        ],
      },
      {
        segments: [
          { text: "when it changed", color: COLORS.purple },
          { text: "," },
        ],
      },
      {
        segments: [
          { text: "and " },
          { text: "who changed it", color: COLORS.orange },
          { text: "." },
        ],
      },
    ],
  },

  // SECTION 4 – INTERVIEWER
  {
    id: "sec4-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [
          { text: '...So "' },
          { text: "undo", color: COLORS.pink },
          { text: '" isn\'t really the main idea.' },
        ],
      },
    ],
  },

  // SECTION 5 – CANDIDATE 2
  {
    id: "sec5-candidate2",
    speaker: "candidate2",
    label: "Candidate 2:",
    lines: [
      {
        segments: [
          { text: "History", color: COLORS.green },
          { text: " is." },
        ],
      },
    ],
  },
];
