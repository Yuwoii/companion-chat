import type { MediaItem } from "@/engine/media";

const PLACEHOLDER = "Original placeholder made for this repo. Replace before launch.";

/** Neutral placeholders only. Final media needs a licence and written consent that covers AI use. */
export const MEDIA: MediaItem[] = [
  { id: "p-toaster", kind: "photo", file: "toaster.svg", tags: ["toaster", "shop"], places: [], light: [], beat: "toaster", alt: "Placeholder drawing of an old toaster", licence: PLACEHOLDER },
  { id: "p-recorder", kind: "photo", file: "recorder.svg", tags: ["recorder", "shop"], places: [], light: [], beat: "recorder", alt: "Placeholder drawing of a tape recorder", licence: PLACEHOLDER },
  { id: "p-cassette", kind: "photo", file: "cassette.svg", tags: ["cassette", "recorder"], places: [], light: [], beat: "cassette", alt: "Placeholder drawing of a cassette", licence: PLACEHOLDER },
  { id: "p-parts", kind: "photo", file: "parts.svg", tags: ["parts", "recorder"], places: [], light: [], beat: "motor", alt: "Placeholder drawing of machine parts", licence: PLACEHOLDER },
  { id: "p-lamp", kind: "photo", file: "lamp.svg", tags: ["lamp", "home"], places: [], light: [], beat: "market", alt: "Placeholder drawing of a lamp", licence: PLACEHOLDER },
  { id: "p-shop-day", kind: "photo", file: "shop-day.svg", tags: ["shop", "workbench"], places: ["shop"], light: ["morning", "day"], alt: "Placeholder drawing of a workbench in daylight", licence: PLACEHOLDER },
  { id: "p-home-evening", kind: "photo", file: "home-evening.svg", tags: ["home", "window", "evening"], places: ["home"], light: ["evening", "night"], alt: "Placeholder drawing of a window at night", licence: PLACEHOLDER },
  { id: "c-motor", kind: "clip", file: "motor.mp3", tags: ["motor", "recorder"], places: [], light: [], beat: "motor", alt: "Placeholder sound: a small motor humming", licence: PLACEHOLDER },
];

export const mediaById = new Map(MEDIA.map((m) => [m.id, m]));
