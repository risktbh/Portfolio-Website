import { useEffect, useLayoutEffect, useRef } from "react";
import { portfolioModules } from "../portfolioModules";
import styles from "./GooeyNav.module.css";

export default function GooeyNav({ items, activeIndex, onChange }) {
  const canvasRef = useRef(null);
  const listRef = useRef(null);
  const engineRef = useRef(null);
  const indexRef = useRef(activeIndex);

  useLayoutEffect(() => {
    indexRef.current = activeIndex;
    engineRef.current?.go(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const list = listRef.current;
    const media = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let disposed = false;

    function stop() {
      canvas.hidden = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    }

    async function sync() {
      if (!media.matches) {
        stop();
        return;
      }

      // The portfolio loader reports bundle failures and offers a reload.
      const motion = await portfolioModules.navigation().catch(() => null);
      if (!motion || disposed || !media.matches || engineRef.current) return;
      engineRef.current = motion.createGooeyNav(canvas, list, indexRef.current);
      canvas.hidden = !engineRef.current;
    }

    function onContextLost(event) {
      event.preventDefault();
      stop();
    }

    sync();
    media.addEventListener("change", sync);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", sync);
    return () => {
      disposed = true;
      media.removeEventListener("change", sync);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", sync);
      stop();
    };
  }, [items.length]);

  return (
    <nav aria-label="Main navigation" className={styles.nav}>
      <div className={styles.stage}>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" hidden />
        <ul ref={listRef} className={styles.list}>
          {items.map((item, index) => (
            <li key={item.href} data-gooey-index={index}>
              <a
                href={item.href}
                className={styles.link}
                aria-current={index === activeIndex ? "location" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  onChange(index, item);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
