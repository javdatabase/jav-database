const RELOAD_FLAG = "chunkReloadAttempted";
const SW_UPDATE_TIMEOUT_MS = 2000;
const CHUNK_ERROR_PATTERN =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|loading chunk \d+ failed|chunkloaderror/i;

export function isChunkLoadError(error) {
  const message = `${error?.message || error || ""}`;
  return (
    error?.name === "ChunkLoadError" || CHUNK_ERROR_PATTERN.test(message)
  );
}

function reload() {
  window.location.reload();
}

// Stale JS chunk after a new deploy: force the service worker to fetch the
// latest build, wait briefly for it to take control, then hard-reload so the
// page picks up the current chunk hashes. Guarded by sessionStorage so a
// genuinely broken/offline asset reloads once instead of looping forever.
export function recoverFromChunkError() {
  if (sessionStorage.getItem(RELOAD_FLAG)) {
    return false;
  }
  sessionStorage.setItem(RELOAD_FLAG, "1");

  if (!("serviceWorker" in navigator)) {
    reload();
    return true;
  }

  const swUpdated = new Promise((resolve) => {
    navigator.serviceWorker.addEventListener("controllerchange", resolve, {
      once: true,
    });
  });

  navigator.serviceWorker
    .getRegistration()
    .then((registration) => registration && registration.update())
    .catch(() => {});

  Promise.race([
    swUpdated,
    new Promise((resolve) => setTimeout(resolve, SW_UPDATE_TIMEOUT_MS)),
  ]).then(reload);

  return true;
}

export function clearChunkErrorFlag() {
  sessionStorage.removeItem(RELOAD_FLAG);
}
