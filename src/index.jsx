import { createRoot } from "react-dom/client";

import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { prewarm } from "./services/prewarm";
import {
  recoverFromChunkError,
  clearChunkErrorFlag,
} from "./helpers/chunk-error-recovery";

import "./index.css";

prewarm();

// Covers dynamic imports that fail outside of componentLoader (e.g. CSS/module
// preloads Vite inserts alongside a lazy chunk).
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  recoverFromChunkError();
});

function setFullHeight() {
  document.documentElement.style.setProperty("--full-h", `${window.innerHeight}px`);
}
setFullHeight();
window.addEventListener("resize", setFullHeight);

const root = createRoot(document.getElementById("root"));
root.render(<App />);

// App booted fine — allow a future chunk-load error (e.g. after the next
// deploy) to trigger the reload-once recovery again.
setTimeout(clearChunkErrorFlag, 10000);

reportWebVitals(console.log);
