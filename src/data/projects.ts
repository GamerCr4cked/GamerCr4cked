export type ProjectStatus = "Complete" | "Building" | "Rework" | "Experiment";

export interface Project {
  name: string;
  category: string;
  description: string;
  details: string;
  status: ProjectStatus;
  statusLabel: string;
  initials: string;
  accent: "cyan" | "violet" | "lime" | "blue";
  stack: string[];
  repository?: string;
  sourcePrivate?: boolean;
  website?: string;
  avatar?: string;
  banner?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "TURNOVA",
    category: "Discord · Multiplayer party game",
    description: "A multiplayer Discord party-game bot with independent lobbies, Classic Truth or Dare, AI-generated prompts, and player-selection modes.",
    details: "Its completed feature set includes host-led sessions, optional voice-channel linking, reviewed prompts, player profiles, prompt reports, and persistent session storage. TURNOVA is now in maintenance mode.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "T", accent: "violet",
    stack: ["Node.js", "Discord.js", "Gemini", "SQLite"],
    sourcePrivate: true,
    avatar: "/images/projects/turnova.png",
    banner: "/images/projects/turnova-banner.webp",
    featured: true,
  },
  {
    name: "NEXORA",
    category: "Discord · AI assistant",
    description: "A friendly, self-hosted Discord assistant built for context-aware conversations across servers and DMs.",
    details: "NEXORA keeps bounded per-channel conversation history in SQLite, understands relevant Discord context such as mentions and replies, and supports configurable AI providers and server controls. Feature development is complete; the project is maintained for fixes and compatibility.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "N", accent: "cyan",
    stack: ["Node.js", "Discord.js", "SQLite", "Google Gemini"],
    sourcePrivate: true,
    avatar: "/images/projects/nexora.png",
    banner: "/images/projects/nexora-banner.webp",
    featured: true,
  },
  {
    name: "Kiko",
    category: "Discord · AI companion",
    description: "A friendly AI companion for Discord, designed for natural conversations with a distinct, cheerful personality.",
    details: "Kiko combines persistent channel-based SQLite memory, Discord-aware context, configurable response modes, and mention-event continuity. Unlike NEXORA's assistant identity, Kiko is built around a companion-style experience. It is complete and in maintenance mode.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "K", accent: "lime",
    stack: ["Node.js", "Discord.js", "SQLite", "Google Gemini"],
    sourcePrivate: true,
    avatar: "/images/projects/kiko.png",
    banner: "/images/projects/kiko-banner.webp",
    featured: true,
  },
  {
    name: "Tidewritten",
    category: "Web · Story library",
    description: "An online light-novel library for browsing original series, volumes, chapters, and available language editions.",
    details: "Tidewritten is built with Astro and TypeScript, styled with Tailwind CSS, and hosted on Cloudflare Workers. Its reader includes language editions, chapter navigation, and browser-based reading preferences.",
    status: "Building", statusLabel: "Live · Ongoing", initials: "TW", accent: "cyan",
    stack: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    repository: "https://github.com/GamerCr4cked/Tidewritten",
    website: "https://tidewritten.gcr4cked.dpdns.org/",
    avatar: "https://raw.githubusercontent.com/GamerCr4cked/GamerCr4cked/main/Tidewrittern-icon.png",
    banner: "https://raw.githubusercontent.com/GamerCr4cked/GamerCr4cked/main/Tidewritten-banner.png",
    featured: true,
  },
  {
    name: "OPsCoder",
    category: "Desktop · AI client",
    description: "A Windows desktop AI client for working with different model providers through one chat-focused application.",
    details: "Built with Electron, React, and TypeScript, OPsCoder includes persistent SQLite chats, provider connections, model discovery, themes, encrypted credentials, and an optional CLI workflow with command approval.",
    status: "Building", statusLabel: "In development", initials: "OC", accent: "violet",
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    repository: "https://github.com/GamerCr4cked/OPsCoder",
  },
  {
    name: "Omnyx / Exile",
    category: "Gaming · Desktop platform + RPG",
    description: "Omnyx is a desktop game platform with a shared runtime; Exile is its featured pixel-art story RPG.",
    details: "The current prototype has an offline game library, in-app scene transitions, save slots, and a reusable 2D runtime. A remote catalogue and downloadable game packages are planned, not yet implemented.",
    status: "Building", statusLabel: "In development", initials: "OX", accent: "blue",
    stack: ["Python", "pygame-ce", "2D runtime", "Windows"],
    repository: "https://github.com/GamerCr4cked/Omnyx",
  },
  {
    name: "PowerCoreSMP",
    category: "Minecraft · Plugin ecosystem",
    description: "A core-based progression system for Paper and Purpur servers, featuring 13 cores and 71 abilities.",
    details: "The monorepo brings together a Java plugin, vanilla resource pack, CoreAPP Discord bot, ritual altars, heart recovery, and a player guide. Current work focuses on balancing, visual polish, and gameplay fixes.",
    status: "Rework", statusLabel: "Rework in progress", initials: "PC", accent: "lime",
    stack: ["Java", "Paper / Purpur", "Maven", "Discord"],
    sourcePrivate: true,
    website: "https://pcsmp.gcr4cked.dpdns.org/",
  },
  {
    name: "GC-AI",
    category: "AI · Local experiment",
    description: "A compact local AI experiment exploring language-model inference on everyday hardware.",
    details: "Uses Python, llama.cpp, and a small Qwen model to explore local inference, model setup, and the practical trade-offs of running AI with limited resources.",
    status: "Experiment", statusLabel: "Experiment", initials: "AI", accent: "blue",
    stack: ["Python", "llama.cpp", "Qwen"],
  },
];
