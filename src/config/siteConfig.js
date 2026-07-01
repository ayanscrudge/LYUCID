// ---------------------------------------------------------------------------
// SITE CONTENT — edit this file to change every word on the site.
// ---------------------------------------------------------------------------

export const OPERATIVE = {
  name: "Ayan Ansari",
  role: "Cinematic Video Editor",
  location: "Available worldwide — remote",
};

export const BOOT_LINES = [
  "INITIALIZING DOSSIER...",
  "OPERATIVE: AYAN ANSARI",
  "CLASS: CINEMATIC EDITOR",
  "PRIMARY SYSTEM: DAVINCI RESOLVE",
  "LOADING REEL...",
];

// Each project plays inside the laptop screen, in order, as the visitor
// scrolls through the hinge-opening sequence. Drop the real files at
// public/videos/project-1.mp4 ... project-4.mp4 (see README).
export const PROJECTS = [
  {
    id: "project-1",
    code: "MISSION_01",
    title: "Reel One",
    client: "Client on request",
    year: "2025",
    software: "DaVinci Resolve",
    category: "Narrative / Color",
    video: "/videos/project-1.mp4",
  },
  {
    id: "project-2",
    code: "MISSION_02",
    title: "Reel Two",
    client: "Client on request",
    year: "2025",
    software: "DaVinci Resolve",
    category: "Commercial / Motion",
    video: "/videos/project-2.mp4",
  },
  {
    id: "project-3",
    code: "MISSION_03",
    title: "Reel Three",
    client: "Client on request",
    year: "2024",
    software: "DaVinci Resolve + AE",
    category: "Music / Sound Design",
    video: "/videos/project-3.mp4",
  },
  {
    id: "project-4",
    code: "MISSION_04",
    title: "Reel Four",
    client: "Client on request",
    year: "2024",
    software: "DaVinci Resolve",
    category: "Documentary / Pacing",
    video: "/videos/project-4.mp4",
  },
];

export const ABOUT = {
  eyebrow: "DOSSIER // 01",
  heading: "Editing is the last draft of the story.",
  paragraphs: [
    "I'm Ayan Ansari, a video editor working in the space between footage and feeling — the cut that decides whether a moment lands or passes by unnoticed.",
    "My work is built inside DaVinci Resolve, start to finish: editorial, color, and sound design under one roof, so pacing and grade are never fighting each other. I care about rhythm as much as narrative — how a scene breathes, where a cut hides, when silence does more than a score can.",
    "I take footage and shape it into something with intent: structure, motion, grade, mix. The result should feel inevitable, like it could not have been cut any other way.",
  ],
};

export const SKILLS = {
  eyebrow: "SYSTEM // 02",
  heading: "Primary system, and the tools around it.",
  primary: {
    label: "PRIMARY",
    name: "DaVinci Resolve",
    detail: "Editorial, color grading, and Fairlight sound design in a single timeline.",
  },
  secondary: [
    { name: "Adobe Premiere Pro", detail: "Cross-platform editorial, client-native project handoff." },
    { name: "After Effects", detail: "Motion graphics, compositing, title design." },
    { name: "Photoshop", detail: "Thumbnails, keyframe retouching, texture work." },
  ],
};

export const CONTACT = {
  eyebrow: "TRANSMISSION // 03",
  heading: "Let's cut something worth watching.",
  subheading: "Available for freelance and long-form collaboration.",
  email: "hello@lyucid.media",
  instagram: {
    label: "@lyucid.media",
    url: "https://www.instagram.com/lyucid.media/",
  },
};

// HUD micro-panels rendered around the laptop during the hero sequence.
export const HUD_LABELS = {
  status: "ONLINE",
  systemId: "SYS.RESOLVE-01",
};
