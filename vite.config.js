import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ["babel-plugin-styled-components"],
      },
    }),
  ],
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 700,
  },
  define: {
    SC_DISABLE_SPEEDY: false,
  },
});
