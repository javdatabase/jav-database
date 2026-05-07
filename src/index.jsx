import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { prewarm } from "./services/prewarm";

import "./index.css";

prewarm();

function setFullHeight() {
  document.documentElement.style.setProperty("--full-h", `${window.innerHeight}px`);
}
setFullHeight();
window.addEventListener("resize", setFullHeight);

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);

reportWebVitals(console.log);
