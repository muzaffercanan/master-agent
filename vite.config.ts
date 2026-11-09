import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { notesPlugin } from "./scripts/notes-plugin";

// `--mode sandbox` (the "master-atlasi-sandbox" launch entry) keeps test data away from the real notes/ folder
export default defineConfig(({ mode }) => ({
  plugins: [react(), notesPlugin(mode === "sandbox" ? "node_modules/.notes-sandbox" : "notes")],
  // relative asset paths so dist/ works from any folder or static host
  base: "./",
  server: { port: 5173 },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
}));
