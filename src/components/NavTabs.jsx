import { useEffect, useRef, useState } from "react";
import GooeyNav from "./GooeyNav";

export default function NavTabs({ items, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const lock = useRef(null);

  useEffect(() => {
    const sections = items.map(item => document.querySelector(item.href));

    const syncSection = () => {
      clearTimeout(lock.current);
      lock.current = null;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = sections.findLastIndex(section => section?.getBoundingClientRect().top <= 160);
      setActiveIndex(atBottom ? items.length - 1 : Math.max(0, index));
    };

    // Ignore intermediate sections while scrolling to a link, including long jumps.
    const handleScroll = () => {
      if (!lock.current) {
        syncSection();
        return;
      }
      clearTimeout(lock.current);
      lock.current = setTimeout(syncSection, 150);
    };

    syncSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncSection);
    return () => {
      clearTimeout(lock.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncSection);
    };
  }, [items]);

  const handleSelect = (index, item) => {
    const section = document.querySelector(item.href);
    if (!section) return;
    setActiveIndex(index);
    onNavigate();
    clearTimeout(lock.current);
    lock.current = setTimeout(() => { lock.current = null; }, 250);
    section.scrollIntoView({ block: "start" });
  };

  return <GooeyNav items={items} activeIndex={activeIndex} onChange={handleSelect} />;
}
