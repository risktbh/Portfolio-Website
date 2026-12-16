import { useEffect } from "react";

// Native snapping handles touch, keyboard and scrollbar movement. Group wheel
// events so a trackpad's momentum cannot carry one gesture across several stops.
export default function useSectionScroll(items, enabled) {
  useEffect(() => {
    if (!enabled) return;
    const sections = items.map(item => document.querySelector(item.href));
    const header = document.querySelector(".site-header");
    let lastWheel = 0;
    let distance = 0;
    let consumed = false;
    let scrolling = false;
    let fallback;

    function finishScroll() {
      clearTimeout(fallback);
      scrolling = false;
    }

    function handleWheel(event) {
      if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (event.target.closest?.('[role="dialog"], textarea, select, [contenteditable="true"]')) return;

      event.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 160) {
        distance = 0;
        consumed = false;
      }
      lastWheel = now;
      if (consumed || scrolling) return;
      distance += event.deltaY * (event.deltaMode === 0 ? 1 : 16);
      if (Math.abs(distance) < 10) return;
      consumed = true;

      const direction = Math.sign(distance);
      const offset = header.offsetHeight;
      const height = window.innerHeight - offset;
      const index = Math.max(0, sections.findLastIndex(section =>
        section.getBoundingClientRect().top <= offset + 2
      ));
      const rect = sections[index].getBoundingClientRect();
      const remaining = direction > 0 ? rect.bottom - window.innerHeight : offset - rect.top;
      const next = sections[index + direction];

      // A tall section gets as many full-screen steps as needed to read it.
      if (remaining > 2) {
        window.scrollBy({ top: direction * Math.min(height, remaining) });
      } else if (next) {
        next.scrollIntoView({ block: "start" });
      } else {
        return;
      }
      scrolling = true;
      fallback = setTimeout(finishScroll, 900); // browsers without scrollend
    }

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scrollend", finishScroll);
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scrollend", finishScroll);
    };
  }, [items, enabled]);
}
