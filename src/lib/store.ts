/**
 * A tiny browser-storage store for useSyncExternalStore.
 * Falls back to memory if storage is blocked (private windows, strict settings), so the shop still works.
 */
export function createStore<T>(key: string, initial: T, sanitize: (raw: unknown) => T) {
  let cache: T = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) cache = sanitize(JSON.parse(raw));
    } catch {
      /* storage blocked or corrupted: keep the in-memory value */
    }
  };

  return {
    getSnapshot: () => {
      load();
      return cache;
    },
    getServerSnapshot: () => initial,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    set: (next: T) => {
      load();
      cache = next;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      listeners.forEach((l) => l());
    },
  };
}
