import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://gcr4cked.dpdns.org",
  vite: { plugins: [tailwindcss()] },
});
