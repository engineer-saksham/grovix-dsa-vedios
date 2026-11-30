export type TextSegment = {
  text: string;
  color?: string; // If undefined, defaults to white (#FFFFFF)
};

export type InterviewSection = {
  id: string;
  speaker: "interviewer" | "candidate1" | "candidate2";
  label: string;
  lines: TextSegment[][];
  startFrame: number;
  typeDuration: number; // frames to finish typing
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

export const DEBUGGING_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER (0 - 2s -> frames 0 - 60)
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "What is " },
        { text: "debugging", color: COLORS.pink },
        { text: "?" },
      ],
    ],
    startFrame: 10,
    typeDuration: 35,
  },

  // SECTION 2 – CANDIDATE 1 (2 - 4s -> frames 60 - 120)
  {
    id: "sec2-candidate1",
    speaker: "candidate1",
    label: "Candidate 1:",
    lines: [
      [
        { text: "Finding " },
        { text: "bugs", color: COLORS.cyan },
        { text: "." },
      ],
    ],
    startFrame: 70,
    typeDuration: 30,
  },

  // SECTION 3 – CANDIDATE 2 (4 - 8s -> frames 120 - 240)
  {
    id: "sec3-candidate2",
    speaker: "candidate2",
    label: "Candidate 2:",
    lines: [
      [
        { text: "Debugging", color: COLORS.green },
        { text: " is proving" },
      ],
      [
        { text: "your " },
        { text: "assumptions", color: COLORS.purple },
        { text: " wrong" },
      ],
      [
        { text: "until only the " },
        { text: "truth", color: COLORS.orange },
        { text: " remains." },
      ],
    ],
    startFrame: 130,
    typeDuration: 85,
  },

  // SECTION 4 – INTERVIEWER REACTION (8 - 11s -> frames 240 - 330)
  {
    id: "sec4-interviewer-reaction",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      [
        { text: "Now that's an" },
      ],
      [
        { text: "engineer's", color: COLORS.pink },
        { text: " answer." },
      ],
    ],
    startFrame: 250,
    typeDuration: 55,
  },
];
