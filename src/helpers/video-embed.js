const IFRAME_SRC = /<iframe\b[^>]*?\ssrc\s*=\s*"([^"]*)"/i;

// Returns a normalized https URL for a video embed, or "" when the value is
// not a valid https URL. Accepts either a bare URL or legacy `<iframe src="...">`
// markup, so stored data is never rendered as raw HTML.
export const getSafeEmbedUrl = (value) => {
  const raw = String(value ?? "").trim();
  const candidate = raw.startsWith("<") ? raw.match(IFRAME_SRC)?.[1] ?? "" : raw;
  try {
    const url = new URL(candidate);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
};
