// File: src/data/interviewCard.ts


export type Segment = {
  text: string;
  color?: string; // agar nahi diya to white
};

export type Line = Segment[];

export type Speaker = "interviewer" | "candidate1" | "candidate2";

export type Block = {
  speaker: Speaker;
  label: string;
  lines: Line[];
};

export type InterviewCardData = {
  blocks: Block[];
  footerText: string;
  handle: string;
  logoType: "instagram" | "grovix" | "none";
};

const PINK = "#ff4d6d";
const CYAN = "#00e5ff";
const GREEN = "#3ddc84";
const PURPLE = "#b388ff";
const ORANGE = "#ffab40";


export const defaultInterviewCard: InterviewCardData = {
  handle: "@grovix.tech",
  logoType: "instagram",
  footerText: "{ @grovix.tech }",
  blocks: [
    {
      speaker: "interviewer",
      label: "Interviewer:",
      lines: [
        [
          { text: "What is " },
          { text: "encapsulation", color: PINK },
          { text: "?" },
        ],
      ],
    },
    {
      speaker: "candidate1",
      label: "Candidate 1:",
      lines: [
        [
          { text: "Wrapping " },
          { text: "data", color: CYAN },
          { text: " and " },
          { text: "methods", color: CYAN },
          { text: " together." },
        ],
      ],
    },
    {
      speaker: "candidate2",
      label: "Candidate 2:",
      lines: [
        [
          { text: "Encapsulation", color: GREEN },
          { text: " isn't hiding data." },
        ],
        [
          { text: "It's " },
          { text: "preventing misuse", color: PURPLE },
          { text: " without" },
        ],
        [
          { text: "preventing " },
          { text: "usefulness", color: ORANGE },
          { text: "." },
        ],
      ],
    },
    {
      speaker: "interviewer",
      label: "Interviewer:",
      lines: [
        [
          { text: "That's " },
          { text: "interview-level", color: PINK },
          { text: " thinking." },
        ],
      ],
    },
  ],
};