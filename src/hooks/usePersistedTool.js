import { useCallback, useEffect, useRef } from "react";

function usePersistedTool(storageKey) {
  const hasCopiedRef = useRef(false);

  const cacheRef = useRef(null);
  if (cacheRef.current === null) {
    try {
      const s = sessionStorage.getItem(storageKey);
      cacheRef.current = s ? JSON.parse(s) : {};
    } catch (e) {
      cacheRef.current = {};
    }
  }

  useEffect(() => {
    const clearIfCopied = () => {
      if (hasCopiedRef.current) {
        sessionStorage.removeItem(storageKey);
      }
    };
    window.addEventListener("beforeunload", clearIfCopied);
    return () => {
      window.removeEventListener("beforeunload", clearIfCopied);
      clearIfCopied();
    };
  }, [storageKey]);

  const markCopied = useCallback(() => {
    hasCopiedRef.current = true;
  }, []);

  const clearStorage = useCallback(() => {
    sessionStorage.removeItem(storageKey);
    hasCopiedRef.current = false;
  }, [storageKey]);

  return { cache: cacheRef.current, markCopied, clearStorage };
}

export default usePersistedTool;
