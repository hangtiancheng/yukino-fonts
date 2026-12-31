import assert from "node:assert/strict";
import { test } from "node:test";

test("tester validates saved settings and survives storage failures", async () => {
  const saved = new Map([
    ["rico:face", '"Rico_2"'],
    ["rico:size", "999"],
    ["rico:text", "{}"],
    ["rico:theme", "invalid JSON"],
  ]);
  const browser = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem() {
        throw new Error("Quota exceeded");
      },
    },
  });
  Object.defineProperty(globalThis, "window", {
    value: browser,
    configurable: true,
  });
  try {
    const {
      ricoStore: store,
      faceAtom,
      sizeAtom,
      textAtom,
      themeAtom,
      DEFAULT_TEXT,
    } = await import("../src/browser/store.ts");
    assert.equal(store.get(faceAtom), "Rico_2");
    assert.equal(store.get(sizeAtom), 72);
    assert.equal(store.get(textAtom), DEFAULT_TEXT);
    assert.equal(store.get(themeAtom), "system");
    const unsubscribe = store.sub(textAtom, () => {});
    store.set(textAtom, "漢字 ABC");
    assert.equal(store.get(textAtom), "漢字 ABC");
    saved.set("rico:text", '"Updated"');
    const change = Object.assign(new Event("storage"), { key: "rico:text" });
    browser.dispatchEvent(change);
    assert.equal(store.get(textAtom), "Updated");
    saved.clear();
    browser.dispatchEvent(Object.assign(new Event("storage"), { key: null }));
    assert.equal(store.get(textAtom), DEFAULT_TEXT);
    unsubscribe();
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});
