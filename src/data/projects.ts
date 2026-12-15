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
    description: "A Discord party-game bot with independent lobbies, Truth or Dare, AI-generated prompts, and player-selection modes.",
    details: "TURNOVA includes host-led sessions, optional voice-channel linking, player profiles, prompt reports, and persistent session storage. Feature development is complete; it is now maintained for fixes.",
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
    description: "A self-hosted Discord assistant for context-aware conversations in servers and direct messages.",
    details: "NEXORA stores limited conversation history in SQLite, uses Discord context such as mentions and replies, and supports configurable AI providers and server controls. Feature development is complete; maintenance focuses on fixes and compatibility.",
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
    description: "An AI companion for Discord with a distinct personality and natural conversation flow.",
    details: "Kiko uses channel-based SQLite memory, Discord context, configurable response modes, and mention continuity. It is complete and maintained for fixes.",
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
    description: "A web-based light-novel library for browsing original series, volumes, chapters, and language editions.",
    details: "Tidewritten is a completed multilingual light-novel reading platform built with Astro, TypeScript, and Tailwind CSS, and hosted on Cloudflare Workers. Its reader supports available language editions, chapter navigation, and browser-saved preferences. Feature development is complete; maintenance is limited to content updates, fixes, and compatibility work.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "TW", accent: "cyan",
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
    description: "A Windows desktop AI client that brings multiple model providers into one chat interface.",
    details: "OPsCoder is built with Electron, React, and TypeScript. It includes saved chats, provider connections, model discovery, themes, encrypted credentials, and an optional CLI workflow with command approval.",
    status: "Building", statusLabel: "In development", initials: "OC", accent: "violet",
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    repository: "https://github.com/GamerCr4cked/OPsCoder",
  },
  {
    name: "Omnyx / Exile",
    category: "Gaming · Desktop platform + RPG",
    description: "Omnyx is a desktop game platform. Exile is a separate pixel-art story RPG designed to run within it.",
    details: "The prototype includes an offline game library, in-app scene transitions, save slots, and a reusable 2D runtime. A remote catalogue and downloadable game packages are planned.",
    status: "Building", statusLabel: "In development", initials: "OX", accent: "blue",
    stack: ["Python", "pygame-ce", "2D runtime", "Windows"],
    repository: "https://github.com/GamerCr4cked/Omnyx",
  },
  {
    name: "PowerCoreSMP",
    category: "Minecraft · Plugin ecosystem",
    description: "A Minecraft progression system for Paper and Purpur servers, with 13 cores and 71 abilities.",
    details: "The project includes a Java plugin, resource pack, CoreAPP Discord bot, ritual altars, heart recovery, and a player guide. Current work focuses on balance, visual issues, and gameplay fixes.",
    status: "Rework", statusLabel: "Rework in progress", initials: "PC", accent: "lime",
    stack: ["Java", "Paper / Purpur", "Maven", "Discord"],
    sourcePrivate: true,
    website: "https://pcsmp.gcr4cked.dpdns.org/",
  },
  {
    name: "GC-AI",
    category: "AI · Local experiment",
    description: "A local AI experiment testing language-model inference on everyday hardware.",
    details: "Uses Python, llama.cpp, and a small Qwen model to test local inference and understand its hardware requirements.",
    status: "Experiment", statusLabel: "Experiment", initials: "AI", accent: "blue",
    stack: ["Python", "llama.cpp", "Qwen"],
  },
];
