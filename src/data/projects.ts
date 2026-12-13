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
  website?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "TURNOVA",
    category: "Discord · Party game",
    description: "A turn-based party game bot built around prompts, group play, and voice-channel sessions.",
    details: "A finished Discord bot with interactive game flows, AI-assisted prompts, and a focus on keeping group sessions simple to run.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "T", accent: "violet",
    stack: ["Node.js", "Discord.js", "Gemini API"],
    repository: "https://github.com/GamerCr4cked/TURNOVA", featured: true,
  },
  {
    name: "NEXORA",
    category: "Discord · AI assistant",
    description: "A conversational Discord assistant designed to understand context and respond naturally.",
    details: "Feature-complete, with context-aware conversations, mention handling, and persistent conversation support. Now maintained rather than actively expanded.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "N", accent: "cyan",
    stack: ["Node.js", "Discord.js", "Google AI"],
    repository: "https://github.com/GamerCr4cked/NEXORA", featured: true,
  },
  {
    name: "Kiko",
    category: "Discord · Utility bot",
    description: "A lightweight conversational Discord bot built to be useful without getting in the way.",
    details: "A completed bot project with a focused feature set and a small command surface. The repository is in maintenance mode.",
    status: "Complete", statusLabel: "Complete · Maintenance", initials: "K", accent: "lime",
    stack: ["Node.js", "Discord.js"],
    repository: "https://github.com/GamerCr4cked/Kiko", featured: true,
  },
  {
    name: "Tidewritten",
    category: "Web · Reading platform",
    description: "A multilingual light-novel library and reading experience with a distinctive aquatic visual identity.",
    details: "Built around series, volumes, chapter navigation, and language editions. Development focuses on consistent reading experiences and organized translations.",
    status: "Building", statusLabel: "In development", initials: "TW", accent: "cyan",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare"],
    website: "https://tidewritten.gcr4cked.dpdns.org/",
  },
  {
    name: "OPsCoder",
    category: "Desktop · Developer tool",
    description: "A desktop coding workspace focused on model connections, persistent chats, and a polished Windows experience.",
    details: "An Electron application in development, exploring a practical interface for working with coding models and switching connections without interrupting a session.",
    status: "Building", statusLabel: "In development", initials: "OC", accent: "violet",
    stack: ["Electron", "JavaScript", "OpenCode"],
    repository: "https://github.com/GamerCr4cked/OPsCoder",
  },
  {
    name: "Omnyx / Exile",
    category: "Gaming · Launcher + game",
    description: "A multi-game desktop platform, alongside Exile — a separate story-driven game project.",
    details: "Omnyx is the launcher and platform; Exile is an experience that runs through it. The work is centered on platform architecture, game delivery, and a more complete RPG-style world.",
    status: "Building", statusLabel: "In development", initials: "OX", accent: "blue",
    stack: ["Python", "Pygame", "Desktop UI"],
    repository: "https://github.com/GamerCr4cked/Omnyx",
  },
  {
    name: "PowerCoreSMP",
    category: "Minecraft · Server systems",
    description: "A Minecraft SMP project exploring custom abilities, balancing, and player-facing documentation.",
    details: "The project includes a custom core and ability concept, a player guide, and ongoing rework around visual polish, balance, and gameplay bugs.",
    status: "Rework", statusLabel: "Rework in progress", initials: "PC", accent: "lime",
    stack: ["Minecraft", "Paper", "Plugin systems"],
    website: "https://gamercr4cked.github.io/pcsmp-guide/",
  },
  {
    name: "GC-AI",
    category: "AI · Local experiment",
    description: "A small local AI experiment exploring language models on personal hardware.",
    details: "Uses Python, llama.cpp, and a compact Qwen model to learn about local inference, model setup, and the trade-offs of running AI with limited resources.",
    status: "Experiment", statusLabel: "Experiment", initials: "AI", accent: "blue",
    stack: ["Python", "llama.cpp", "Qwen"],
  },
];
