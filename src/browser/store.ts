import { createStore } from "jotai/vanilla";
import { atomWithStorage } from "jotai/vanilla/utils";

export type RicoFace = "Rico_1" | "Rico_2";
export type ThemePreference = "system" | "light" | "dark";

export const DEFAULT_FACE: RicoFace = "Rico_1";
export const DEFAULT_SIZE = 72;
export const DEFAULT_TEXT = "Do not go gentle into that good night.";

export const MIN_SIZE = 12;
export const MAX_SIZE = 160;
export const MAX_TEXT = 2048;

function preference<T>(
  key: string,
  fallback: T,
  valid: (value: unknown) => value is T,
) {
  function read() {
    try {
      const value: unknown = JSON.parse(
        window.localStorage.getItem(key) ?? "null",
      );
      if (valid(value)) return value;
    } catch {
      // Blocked storage and malformed JSON use the same default.
    }
    return fallback;
  }
  return atomWithStorage<T>(
    key,
    fallback,
    {
      getItem: read,
      setItem(_, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
          // Keep the live atom usable when storage is blocked or full.
        }
      },
      removeItem() {
        try {
          window.localStorage.removeItem(key);
        } catch {
          // The in-memory reset still succeeds.
        }
      },
      subscribe(_, update) {
        const onStorage = (event: StorageEvent) => {
          if (event.key === key || event.key === null) update(read());
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
      },
    },
    { getOnInit: true },
  );
}
export const faceAtom = preference<RicoFace>(
  "rico:face",
  DEFAULT_FACE,
  (v): v is RicoFace => v === "Rico_1" || v === "Rico_2",
);
export const sizeAtom = preference<number>(
  "rico:size",
  DEFAULT_SIZE,
  (v): v is number =>
    typeof v === "number" &&
    Number.isInteger(v) &&
    v >= MIN_SIZE &&
    v <= MAX_SIZE,
);
export const textAtom = preference<string>(
  "rico:text",
  DEFAULT_TEXT,
  (v): v is string => typeof v === "string" && v.length <= MAX_TEXT,
);
export const themeAtom = preference<ThemePreference>(
  "rico:theme",
  "system",
  (v): v is ThemePreference => v === "system" || v === "light" || v === "dark",
);
export const ricoStore = createStore();
