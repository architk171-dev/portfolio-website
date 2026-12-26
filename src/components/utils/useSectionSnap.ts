import { useEffect } from "react";

// One fold per scroll on desktop. Each wheel gesture moves to the next or
// previous section. A section taller than the screen scrolls normally until its
// edge is in view, then the next gesture snaps on. Off on touch devices, narrow
// screens and for reduced-motion users, who keep normal scrolling.
const EDGE = 4; // px of tolerance when checking whether a section edge is in view
const LOCK_MS = 900; // ignore further wheel input while a snap is animating

export function useSectionSnap() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lockedUntil = 0;

    const sections = () =>
      Array.from(document.querySelectorAll<HTMLElement>("#smooth-content .container-main > section, #smooth-content .container-main > footer")).filter(
        (s) => s.offsetHeight > 0
      );

    const go = (y: number) => {
      lockedUntil = performance.now() + LOCK_MS;
      window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: "smooth" });
    };

    const onWheel = (e: WheelEvent) => {
      if (!fine.matches || !wide.matches || reduce.matches) return;
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return; // pinch-zoom or sideways
      const target = e.target as HTMLElement | null;
      // Let open dialogs, modals and inner scroll areas scroll themselves.
      if (target?.closest("[role='dialog'], .pc-detail, [data-no-snap]")) return;

      if (performance.now() < lockedUntil) {
        e.preventDefault();
        return;
      }

      const list = sections();
      if (list.length === 0) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const top = (s: HTMLElement) => s.getBoundingClientRect().top + y;
      // Current section: the last one whose top is at or above the viewport top.
      let i = 0;
      list.forEach((s, n) => {
        if (top(s) <= y + EDGE) i = n;
      });
      const cur = list[i];
      const curTop = top(cur);
      const curBottom = curTop + cur.offsetHeight;

      if (e.deltaY > 0) {
        // Tall section with content still below: scroll normally.
        if (curBottom > y + vh + EDGE) return;
        const next = list[i + 1];
        if (!next) return;
        e.preventDefault();
        go(top(next));
      } else {
        // Inside a tall section and not yet at its top: scroll normally.
        if (curTop < y - EDGE) return;
        const prev = list[i - 1];
        if (!prev) return;
        e.preventDefault();
        // Land on the previous section's top, or its last screen if it is tall.
        const prevTop = top(prev);
        go(prev.offsetHeight > vh ? prevTop + prev.offsetHeight - vh : prevTop);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);
}
