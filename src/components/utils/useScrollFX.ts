import { useEffect } from "react";

// Two scroll effects, both skipped for reduced-motion users:
// 1. Metric values that are a single number count up when they enter view.
// 2. Vibe Check metric cards rise in (other sections use data-reveal).
const NUM = /^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/;
const COUNT_SEL = ".metric-value, .vc-value";
const REVEAL_SEL = ".vc-metric";

function countUp(el: HTMLElement) {
  const raw = el.dataset.final ?? el.textContent ?? "";
  const m = raw.trim().match(NUM);
  if (!m) return;
  if (el.dataset.counting) return;
  el.dataset.final = raw;
  el.dataset.counting = "1";
  const [, pre, num, post] = m;
  const target = parseFloat(num);
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  const start = performance.now();
  const dur = 1100;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = `${pre}${(target * eased).toFixed(decimals)}${post}`;
    if (p < 1) requestAnimationFrame(tick);
    else {
      el.textContent = raw;
      delete el.dataset.counting;
    }
  };
  requestAnimationFrame(tick);
}

export function useScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("fx-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.matches(COUNT_SEL)) countUp(el);
          if (el.matches(REVEAL_SEL)) el.classList.add("is-in");
          io.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    // Tracked per effect run, so a StrictMode re-run observes everything again.
    const seen = new WeakSet<Element>();
    const observeAll = () =>
      document.querySelectorAll<HTMLElement>(`${COUNT_SEL}, ${REVEAL_SEL}`).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    observeAll();
    // Cards and expanded panels mount later; pick them up as they appear.
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove("fx-reveal");
    };
  }, []);
}
