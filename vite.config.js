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
  },
  define: {
    SC_DISABLE_SPEEDY: false,
  },
});
