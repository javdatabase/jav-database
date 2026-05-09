import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { compression } from "vite-plugin-compression2";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ["babel-plugin-styled-components"],
      },
    }),
    compression({
      algorithm: "brotliCompress",
      exclude: [/\.(br|gz|png|jpe?g|gif|svg|ico|woff2?)$/],
      compressionOptions: { params: { [require("zlib").constants.BROTLI_PARAM_QUALITY]: 11 } },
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
