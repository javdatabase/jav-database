import { useCallback, useMemo, useState } from "react";
import Cookies from "js-cookie";

function readIds(storageKey, legacyLastKey, legacyCountKey) {
  let ids = [];
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    ids = Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
  } catch (e) {
    ids = [];
  }
  const legacyLast = Cookies.get(legacyLastKey);
  if (!ids.length && legacyLast) {
    ids = [legacyLast];
    writeIds(storageKey, ids);
  }
  Cookies.remove(legacyLastKey);
  Cookies.remove(legacyCountKey);
  return ids;
}

function writeIds(storageKey, ids) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(ids));
  } catch (e) {
    return;
  }
}

function useSpinHistory({ storageKey, legacyLastKey, legacyCountKey, findItem }) {
  const [ids, setIds] = useState(() =>
    readIds(storageKey, legacyLastKey, legacyCountKey),
  );

  const history = useMemo(
    () => ids.map((id) => findItem(id)).filter(Boolean),
    [ids, findItem],
  );

  const addPick = useCallback(
    (id) => {
      setIds((prev) => {
        const next = [id, ...prev];
        writeIds(storageKey, next);
        return next;
      });
    },
    [storageKey],
  );

  const clearHistory = useCallback(() => {
    writeIds(storageKey, []);
    setIds([]);
  }, [storageKey]);

  return { history, addPick, clearHistory };
}

export default useSpinHistory;
