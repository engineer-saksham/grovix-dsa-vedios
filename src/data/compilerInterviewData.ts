export type TextSegment = {
  text: string;
  color?: string; // If undefined, defaults to white (#FFFFFF)
};

export type InterviewSection = {
  id: string;
  speaker: "interviewer" | "candidate1" | "candidate2";
  label: string;
  lines: TextSegment[][];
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

export const COMPILER_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "What does a " },
        { text: "compiler", color: COLORS.pink },
        { text: " do?" },
      ],
    ],
  },

  // SECTION 2 – CANDIDATE 1
  {
    id: "sec2-candidate1",
    speaker: "candidate1",
    label: "Candidate 1:",
    lines: [
      [
        { text: "It converts " },
        { text: "source code", color: COLORS.cyan },
        { text: " into " },
        { text: "machine code", color: COLORS.cyan },
        { text: "." },
      ],
    ],
  },

  // SECTION 3 – CANDIDATE 2
  {
    id: "sec3-candidate2",
    speaker: "candidate2",
    label: "Candidate 2:",
    lines: [
      [
        { text: "A " },
        { text: "compiler", color: COLORS.pink },
        { text: " takes " },
        { text: "human-written logic", color: COLORS.green },
      ],
      [
        { text: "and transforms it into " },
        { text: "instructions", color: COLORS.purple },
      ],
      [
        { text: "a machine can " },
        { text: "actually execute", color: COLORS.orange },
        { text: "." },
      ],
    ],
  },

  // SECTION 4 – INTERVIEWER
  {
    id: "sec4-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "...So it's not just " },
        { text: "translation", color: COLORS.pink },
        { text: "." },
      ],
    ],
  },

  // SECTION 5 – CANDIDATE 2
  {
    id: "sec5-candidate2",
    speaker: "candidate2",
    label: "Candidate 2:",
    lines: [
      [
        { text: "It's " },
        { text: "translation", color: COLORS.pink },
        { text: " with " },
        { text: "rules", color: COLORS.cyan },
        { text: "." },
      ],
    ],
  },

  // SECTION 6 – INTERVIEWER REACTION
  {
    id: "sec6-interviewer-reaction",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "...Now that's an " },
        { text: "answer", color: COLORS.pink },
        { text: "." },
      ],
    ],
  },
];
