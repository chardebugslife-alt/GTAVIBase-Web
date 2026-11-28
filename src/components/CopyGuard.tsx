"use client";

import { useEffect } from "react";

/** Form fields stay fully usable: people must still type, select and paste. */
function isEditable(t: EventTarget | null) {
  return (
    t instanceof HTMLElement &&
    (t.isContentEditable || t.closest("input, textarea, select, [contenteditable='true']") !== null)
  );
}

/**
 * Site-wide copy deterrent. Blocks copy/cut, text selection, select-all, saving
 * the page, dragging images out and the image right-click menu. This only
 * deters casual copying: anyone with dev tools or a screenshot can still get at
 * the content, and search engines and screen readers still read the page.
 */
export function CopyGuard() {
  useEffect(() => {
    const block = (e: Event) => {
      if (!isEditable(e.target)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || isEditable(e.target)) return;
      if (["c", "x", "a", "s", "p"].includes(e.key.toLowerCase())) e.preventDefault();
    };
    const onContext = (e: MouseEvent) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault();
    };
    const onDrag = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault();
    };
    document.addEventListener("copy", block);
    document.addEventListener("cut", block);
    document.addEventListener("selectstart", block);
    document.addEventListener("keydown", onKey);
    document.addEventListener("contextmenu", onContext);
    document.addEventListener("dragstart", onDrag);
    return () => {
      document.removeEventListener("copy", block);
      document.removeEventListener("cut", block);
      document.removeEventListener("selectstart", block);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("dragstart", onDrag);
    };
  }, []);
  return null;
}
