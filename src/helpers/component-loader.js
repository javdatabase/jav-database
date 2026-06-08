const RELOAD_FLAG = "chunk-reload-attempted";

function componentLoader(lazyComponent, attemptsLeft = 3) {
  return new Promise((resolve, reject) => {
    lazyComponent()
      .then((mod) => {
        sessionStorage.removeItem(RELOAD_FLAG);
        resolve(mod);
      })
      .catch((error) => {
        setTimeout(() => {
          if (attemptsLeft === 1) {
            // Retries kept hitting the same (now-deleted) chunk URL — the cached
            // index.html/SW is referencing hashes from a previous deploy. One full
            // reload fetches the fresh index.html with correct asset references;
            // the session flag stops an infinite loop if the error persists.
            if (!sessionStorage.getItem(RELOAD_FLAG)) {
              sessionStorage.setItem(RELOAD_FLAG, "1");
              window.location.reload();
              return;
            }
            reject(error);
            return;
          }
          componentLoader(lazyComponent, attemptsLeft - 1).then(
            resolve,
            reject,
          );
        }, 500);
      });
  });
}

export default componentLoader;
