// Lives outside React so a scan survives route changes; only stop or reload ends it
function createScanStore(label, run) {
  let state = { running: false, finished: false, done: 0, total: 0, errors: [] };
  let controller = null;
  const listeners = new Set();

  function setState(patch) {
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener());
  }

  async function start() {
    if (controller) return;
    const current = new AbortController();
    controller = current;
    setState({ running: true, finished: false, done: 0, total: 0, errors: [] });
    try {
      await run({
        signal: current.signal,
        onProgress: ({ done, total, errors }) =>
          setState({
            done,
            total,
            errors: errors.length ? state.errors.concat(errors) : state.errors,
          }),
      });
    } catch (e) {
      console.error(`${label} scan failed`, e);
    } finally {
      // a stopped scan has already been replaced or marked finished
      if (controller === current) {
        controller = null;
        setState({ running: false, finished: true, finishedAt: Date.now() });
      }
    }
  }

  function stop() {
    if (!controller) return;
    controller.abort();
    controller = null;
    setState({ running: false, finished: true, finishedAt: Date.now() });
  }

  return {
    label,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getState: () => state,
    start,
    stop,
  };
}

// debug-data is loaded lazily so the global badge doesn't pull all data into the main bundle
const posterScan = createScanStore("posters", async (options) => {
  const { scanDvdPosters } = await import("./debug-data");
  return scanDvdPosters(options);
});

const idolScan = createScanStore("idol images", async (options) => {
  const { scanIdolImages } = await import("./debug-data");
  return scanIdolImages(options);
});

export { posterScan, idolScan };
