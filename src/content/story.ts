import type { Beat } from "@/engine/story";

/** The first story week. Later beats are in docs/PERSONA.md and are added with their media. */
export const BEATS: Beat[] = [
  {
    id: "toaster",
    facts: "Someone brought in a toaster from 1974. It works perfectly. They only wanted Jonna to meet it.",
    photoTag: "toaster",
  },
  {
    id: "recorder",
    facts: "A battered tape recorder arrived at the shop in a box with no name on it. Nobody knows who left it.",
    photoTag: "recorder",
  },
  {
    id: "cassette",
    facts: "There is a cassette stuck inside the recorder. Jonna refuses to force it out.",
    photoTag: "cassette",
  },
  {
    id: "drawers",
    facts: "Ordinary day. Teo has 40 drawers and has labelled none of them. She needed one specific screw.",
  },
  {
    id: "motor",
    facts: "The recorder's motor turns again, but the drive belt is gone. It makes a sad little hum.",
    clipTag: "motor",
    photoTag: "parts",
  },
  {
    id: "market",
    facts: "She went looking for a replacement belt among old spare parts and came home with a lamp instead.",
    photoTag: "lamp",
  },
  {
    id: "belt",
    facts: "The new belt fits. The recorder is ready. Tomorrow she will press play.",
  },
];
