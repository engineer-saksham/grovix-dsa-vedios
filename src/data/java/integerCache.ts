
export type VideoScene = {
  id: string;
  title: string;
  start: number;
  end: number;
  narration: string;
  visual: string;
};

export const integerCacheVideo = {
  brand: "GROVIX INFOTECH",
  series: "JAVA CHALLENGE",
  episode: "01",

  title: "INTEGER CACHE TRAP",
  subtitle: "Same Value. Different References.",

  durationInSeconds: 110,
  fps: 30,
  width: 1080,
  height: 1920,

  theme: {
    background: "#111820",
    lime: "#C6F36B",
    ivory: "#F5F3EB",
    violet: "#9A8BFF",
    coral: "#FFAA70",
    muted: "#87919B",
  },

  code: [
    "Integer a = 127;",
    "Integer b = 127;",
    "",
    "Integer x = 128;",
    "Integer y = 128;",
    "",
    "System.out.println(a == b);",
    "System.out.println(x == y);",
    "System.out.println(x.equals(y));",
  ],

  expectedOutput: [
    "true",
    "false",
    "true",
  ],

  quiz: {
    question: "What will be the output?",
    options: [
      "true, true, true",
      "true, false, true",
      "false, false, true",
      "true, false, false",
    ],
    correctAnswer: 1,
    countdown: 5,
  },

  concept: {
    cacheRange: "-128 to 127",
    referenceComparison: "==",
    valueComparison: ".equals()",
    explanation:
      "Integer caching guarantees reuse for values from -128 to 127. " +
      "Additional values may also be cached depending on JVM configuration.",
  },

  scenes: [
    {
      id: "intro",
      title: "JAVA CHALLENGE",
      start: 0,
      end: 10,
      narration:
        "Aaj ka Java challenge interesting hone wala hai! " +
        "Do Integer variables, same value, lekin kya dono references equal honge?",
      visual: "Animated title and progressive code reveal",
    },
    {
      id: "level-one",
      title: "LEVEL 01 — INTEGER 127",
      start: 10,
      end: 25,
      narration:
        "Sabse pehle do Integer variables banaye. " +
        "Dono mein value 127 hai. Java yahan Integer Cache use kar sakta hai.",
      visual: "Two variables connecting to one cached object",
    },
    {
      id: "level-two",
      title: "LEVEL 02 — INTEGER 128",
      start: 25,
      end: 40,
      narration:
        "Ab value change karke 128 karte hain. " +
        "Typical JVM configuration mein dono separate objects ho sakte hain.",
      visual: "Two separate memory objects with reference arrows",
    },
    {
      id: "level-three",
      title: "LEVEL 03 — PREDICT OUTPUT",
      start: 40,
      end: 55,
      narration:
        "Ab tumhari baari! Code ko dhyan se dekho aur output predict karo.",
      visual: "Code panel and animated quiz transition",
    },
    {
      id: "quiz",
      title: "LOCK YOUR ANSWER",
      start: 55,
      end: 70,
      narration:
        "Tumhare paas five seconds hain. " +
        "Apna answer lock karo!",
      visual: "Interactive-style options and countdown",
    },
    {
      id: "reveal",
      title: "ANSWER REVEAL",
      start: 70,
      end: 83,
      narration:
        "Correct output hai true, false, true! " +
        "Lekin aisa kyun hua? Chalo samajhte hain.",
      visual: "Progressive output reveal",
    },
    {
      id: "explanation",
      title: "INTEGER CACHE EXPLAINED",
      start: 83,
      end: 103,
      narration:
        "Java mein minus 128 se plus 127 tak caching guaranteed hai. " +
        "Double equals object references compare karta hai, " +
        "jabki equals method Integer ki actual value compare karta hai. " +
        "JVM additional values bhi cache kar sakta hai.",
      visual: "Animated memory comparison and reference explanation",
    },
    {
      id: "outro",
      title: "THINK. CODE. UNDERSTAND.",
      start: 103,
      end: 110,
      narration:
        "Aise hi interesting coding challenges ke liye " +
        "Grovix Infotech ko follow karo!",
      visual: "Professional Grovix brand outro",
    },
  ] satisfies VideoScene[],
};
