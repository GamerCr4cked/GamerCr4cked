import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://me.gcspace.xyz",
  vite: { plugins: [tailwindcss()] },
});
