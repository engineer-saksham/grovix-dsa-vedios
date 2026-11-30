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
  yellow: "#E5DF38",
  brandingBraces: "#43D65B",
  brandingText: "#888888",
};

export const ASYNC_AWAIT_INTERVIEW_SECTIONS: InterviewSection[] = [
  // SECTION 1 – INTERVIEWER
  {
    id: "sec1-interviewer",
    speaker: "interviewer",
    label: "Interviewer:",
    lines: [
      {
        segments: [
          { text: "Is " },
          { text: "async/await", color: COLORS.yellow },
          { text: " " },
          { text: "synchronous", color: COLORS.cyan },
          { text: " or " },
          { text: "asynchronous", color: COLORS.green },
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
          { text: "Asynchronous", color: COLORS.green },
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
          { text: "The function is " },
          { text: "asynchronous", color: COLORS.cyan },
          { text: "," },
        ],
      },
      {
        segments: [
          { text: "but " },
          { text: "await", color: COLORS.yellow },
          { text: " makes the code look " },
          { text: "sequential", color: COLORS.purple },
          { text: "." },
        ],
      },
      {
        paragraphGap: true,
        segments: [
          { text: "It " },
          { text: "doesn't block", color: COLORS.green },
          { text: " the JavaScript thread" },
        ],
      },
      {
        segments: [
          { text: "waiting for the promise." },
        ],
      },
      {
        paragraphGap: true,
        segments: [
          { text: "It " },
          { text: "pauses", color: COLORS.cyan },
          { text: " that " },
          { text: "async function", color: COLORS.yellow },
        ],
      },
      {
        segments: [
          { text: "and lets " },
          { text: "other work continue", color: COLORS.green },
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
          { text: "Wait... so " },
          { text: "await", color: COLORS.yellow },
          { text: " doesn't actually" },
        ],
      },
      {
        segments: [
          { text: "block", color: COLORS.purple },
          { text: " " },
          { text: "JavaScript", color: COLORS.cyan },
          { text: "?" },
        ],
      },
    ],
  },
];
