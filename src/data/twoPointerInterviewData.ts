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

export const TWO_POINTER_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "Why does " },
        { text: "Two Pointer", color: COLORS.pink },
        { text: " reduce" },
      ],
      [
        { text: "the " },
        { text: "time complexity", color: COLORS.cyan },
        { text: "?" },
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
        { text: "Because we use " },
        { text: "two pointers", color: COLORS.orange },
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
        { text: "Two pointers aren't the " },
        { text: "optimization", color: COLORS.green },
        { text: "." },
      ],
      [
        { text: "Eliminating", color: COLORS.cyan },
        { text: " " },
        { text: "impossible answers", color: COLORS.pink },
        { text: " is." },
      ],
    ],
  },

  // SECTION 4 – INTERVIEWER REACTION
  {
    id: "sec4-interviewer-reaction",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "...Now that's " },
        { text: "DSA", color: COLORS.orange },
        { text: "." },
      ],
    ],
  },
];
