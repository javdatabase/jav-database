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

setTimeout(clearChunkErrorFlag, 10000);

reportWebVitals(console.log);
