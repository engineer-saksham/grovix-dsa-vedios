export type TextSegment = {
  text: string;
  color?: string; // If undefined, defaults to white (#FFFFFF)
};

export type LineData = {
  segments: TextSegment[];
  paragraphGap?: boolean;
  bulletGap?: boolean;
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

export const NULL_UNDEFINED_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [{ text: "What's the difference between" }],
      },
      {
        segments: [
          { text: "null", color: COLORS.pink },
          { text: " and " },
          { text: "undefined", color: COLORS.pink },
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
          { text: "null", color: COLORS.cyan },
          { text: " means empty, while " },
          { text: "undefined", color: COLORS.cyan },
        ],
      },
      {
        segments: [
          { text: "means a variable hasn't been assigned." },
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
          { text: "Imagine ordering a " },
          { text: "pizza", color: COLORS.green },
          { text: "." },
        ],
      },
      {
        bulletGap: true,
        segments: [
          { text: "• " },
          { text: "undefined", color: COLORS.green },
          { text: " means nobody has decided" },
        ],
      },
      {
        segments: [
          { text: "  which pizza to order." },
        ],
      },
      {
        bulletGap: true,
        segments: [
          { text: "• " },
          { text: "null", color: COLORS.green },
          { text: " means someone explicitly decided:" },
        ],
      },
      {
        segments: [
          { text: "  " },
          { text: "no pizza", color: COLORS.orange },
          { text: "." },
        ],
      },
      {
        paragraphGap: true,
        segments: [
          { text: "One represents " },
          { text: "missing initialization", color: COLORS.purple },
          { text: ";" },
        ],
      },
      {
        segments: [
          { text: "the other represents an " },
          { text: "intentional", color: COLORS.orange },
        ],
      },
      {
        segments: [
          { text: "absence of value", color: COLORS.orange },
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
          { text: "Wait... that's a " },
          { text: "nice distinction", color: COLORS.pink },
          { text: "!" },
        ],
      },
    ],
  },
];
