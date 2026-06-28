import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" чтобы сборка работала и на домене, и на GitLab/GitHub Pages (в подпапке)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
