// Lives outside React so the scan survives route changes; only stop or reload ends it
let state = { running: false, finished: false, done: 0, total: 0, errors: [] };
let controller = null;
const listeners = new Set();

function setState(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function formatError({ code, status }) {
  return status === "fallback" ? code : `${code} (load error)`;
}

function subscribePosterScan(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getPosterScanState() {
  return state;
}

async function startPosterScan() {
  if (controller) return;
  const current = new AbortController();
  controller = current;
  setState({ running: true, finished: false, done: 0, total: 0, errors: [] });
  try {
    // loaded lazily so the global badge doesn't pull all DVD data into the main bundle
    const { scanDvdPosters } = await import("./debug-data");
    await scanDvdPosters({
      signal: current.signal,
      onProgress: ({ done, total, errors }) =>
        setState({
          done,
          total,
          errors: errors.length
            ? state.errors.concat(errors.map(formatError))
            : state.errors,
        }),
    });
  } catch (e) {
    console.error("Poster scan failed", e);
  } finally {
    // a stopped scan has already been replaced or marked finished
    if (controller === current) {
      controller = null;
      setState({ running: false, finished: true });
    }
  }
}

function stopPosterScan() {
  if (!controller) return;
  controller.abort();
  controller = null;
  setState({ running: false, finished: true });
}

export {
  subscribePosterScan,
  getPosterScanState,
  startPosterScan,
  stopPosterScan,
};
