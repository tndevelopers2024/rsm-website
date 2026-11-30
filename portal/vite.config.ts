import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 3000 },
  server: {
    proxy: {
      // Forward /api/* to the local Node.js API server during dev
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
