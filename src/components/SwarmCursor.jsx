import { useEffect, useRef } from "react";

const COUNT = 64;
const SPREAD = 42;
const TAU = Math.PI * 2;
const COLORS = ["#818cf8", "#a5b4fc", "#7dd3fc", "#e0f2fe"];
const TARGETS = 'a[href], button, [role="button"], [role="tab"], [data-swarm-target]';
const IGNORE = 'input, textarea, select, [contenteditable="true"], :disabled, [aria-disabled="true"], [role="dialog"], [data-swarm-ignore]';

function createStar(_, index) {
  const depth = Math.random();
  return {
    x: 0, y: 0, vx: 0, vy: 0,
    phase: (index + Math.random()) / COUNT,
    distance: 9 + Math.random() * (SPREAD - 9),
    spin: 0.5 + Math.random() * 1.1,
    glint: Math.random() * TAU,
    size: 0.55 + depth * 1.1,
    speed: 14 + depth * 26,
    color: COLORS[index % COLORS.length],
    visibility: 1,
    threshold: Math.random(),
  };
}

function getRing(element) {
  const target = element.closest(TARGETS);
  if (!target) return null;

  const { left, top, width, height } = target.getBoundingClientRect();
  // Large cards and expanding project panels have their own hover animations.
  if (!width || !height || width > 300 || height > 80) return null;

  const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius);
  return {
    x: left + width / 2,
    y: top + height / 2,
    width,
    height,
    density: Math.min(1, (width + height) / 165),
    radius: Math.min(width / 2, height / 2, radius || height / 2),
  };
}

// Walk the top and right edges, then mirror them for the other half of the orbit.
function ringPoint(ring, star, time) {
  const { width, height, radius } = ring;
  const half = width + height;
  const travel = (star.phase * 2 * half + time * 55) % (2 * half);
  const side = travel < half ? 1 : -1;
  const d = travel % half;
  const x = Math.min(d, width);
  const y = Math.max(0, d - width);
  const cx = Math.max(radius, Math.min(width - radius, x));
  const cy = Math.max(radius, Math.min(height - radius, y));
  const gap = 3 + 4 * star.distance / SPREAD + Math.sin(time * 2 + star.glint);
  const scale = (radius + gap) / Math.hypot(x - cx, y - cy);
  return {
    x: ring.x + side * (cx + (x - cx) * scale - width / 2),
    y: ring.y + side * (cy + (y - cy) * scale - height / 2),
  };
}

function swarmPoint(pointer, star, time) {
  const angle = star.phase * TAU + time * 0.8 + 0.4 * Math.sin(time * star.spin + star.glint);
  const radius = star.distance + 4 * Math.sin(time * 2 + star.glint);
  return {
    x: pointer.x + Math.cos(angle) * radius,
    y: pointer.y + Math.sin(angle) * radius,
  };
}

function drawStar(ctx, star, time, opacity, flash) {
  const speed = Math.hypot(star.vx, star.vy);
  const trail = Math.min(0.006, 10 / Math.max(speed, 1));
  const twinkle = 0.82 + 0.18 * Math.sin(time * 3.1 + star.glint);
  const size = star.size * (1 + flash * 0.35);

  ctx.globalAlpha = opacity * star.visibility * twinkle;
  ctx.strokeStyle = flash > 0.5 ? "#e0f2fe" : speed > 550 ? "#7dd3fc" : star.color;
  ctx.lineWidth = size * 2;
  ctx.beginPath();
  ctx.moveTo(star.x, star.y);
  ctx.lineTo(star.x - star.vx * trail, star.y - star.vy * trail);
  ctx.stroke();

  if (star.size > 1.45) {
    ctx.globalAlpha *= 0.13;
    ctx.lineWidth = size * 5;
    ctx.stroke();
  }
}

function startSwarm(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const stars = Array.from({ length: COUNT }, createStar);
  const pointer = { x: 0, y: 0 };
  let frame = 0;
  let lastFrame = 0;
  let lastMove = 0;
  let lastClick = -Infinity;
  // Cover the longest trail (10px) and its glow, including antialiasing.
  const padding = 18;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;

  function clearStars() {
    if (left === Infinity) return;
    ctx.clearRect(left - padding, top - padding, right - left + 2 * padding, bottom - top + 2 * padding);
    left = top = Infinity;
    right = bottom = -Infinity;
  }

  function resize() {
    const ratio = Math.max(1, Math.min(window.devicePixelRatio, 2));
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = "round";
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastClick = -Infinity;
    clearStars();
  }

  function animate(now) {
    const opacity = Math.min(1, (2200 - (now - lastMove)) / 650);
    const element = document.elementFromPoint(pointer.x, pointer.y);
    if (opacity <= 0 || !element || element.closest(IGNORE)) {
      stop();
      return;
    }

    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 1 / 30) : 1 / 60;
    lastFrame = now;
    const time = now / 1000;
    const flash = Math.max(0, 1 - (now - lastClick) / 400);
    const ring = getRing(element);
    const brightness = !ring && element.closest("p, h1, h2, h3, li") ? 0.35 : 1;
    const fade = 1 - Math.exp(-dt * 18);
    clearStars();

    for (const star of stars) {
      const goal = ring ? ringPoint(ring, star, time) : swarmPoint(pointer, star, time);
      // Vary spring speed with depth so the smaller stars trail behind.
      const speed = ring ? 30 : star.speed;
      const damping = (1 + dt * speed) ** 2;
      star.vx = (star.vx + (goal.x - star.x) * speed ** 2 * dt) / damping;
      star.vy = (star.vy + (goal.y - star.y) * speed ** 2 * dt) / damping;
      star.x += star.vx * dt;
      star.y += star.vy * dt;
      const targetVisibility = ring && star.threshold > ring.density ? 0 : brightness;
      star.visibility += (targetVisibility - star.visibility) * fade;
      if (star.visibility <= 0.01) continue;
      left = Math.min(left, star.x);
      top = Math.min(top, star.y);
      right = Math.max(right, star.x);
      bottom = Math.max(bottom, star.y);
      drawStar(ctx, star, time, opacity, flash);
    }
    frame = requestAnimationFrame(animate);
  }

  function onPointer(event) {
    if (event.pointerType !== "mouse" || document.hidden) return;
    if (event.target.closest?.(IGNORE)) {
      if (frame) stop();
      return;
    }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    lastMove = performance.now();

    if (!frame) {
      lastFrame = 0;
      for (const star of stars) {
        const position = swarmPoint(pointer, star, lastMove / 1000);
        star.x = position.x;
        star.y = position.y;
        star.vx = star.vy = 0;
        star.visibility = 1;
      }
      frame = requestAnimationFrame(animate);
    }

    if (event.type === "pointerdown" && event.button === 0) {
      lastClick = lastMove;
      for (const star of stars) {
        const dx = star.x - pointer.x;
        const dy = star.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const kick = 1900 * Math.max(0, 1 - distance / (SPREAD * 2.2));
        star.vx += (dx / distance) * kick;
        star.vy += (dy / distance) * kick;
      }
    }
  }

  resize();
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  window.addEventListener("pointermove", onPointer, options);
  window.addEventListener("pointerdown", onPointer, options);
  window.addEventListener("pointercancel", stop, options);
  window.addEventListener("resize", resize, options);
  window.addEventListener("blur", stop, options);
  document.documentElement.addEventListener("pointerleave", stop, options);
  document.addEventListener("visibilitychange", stop, options);

  return () => {
    controller.abort();
    stop();
  };
}

export default function SwarmCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let cleanup;
    function sync() {
      cleanup?.();
      cleanup = media.matches ? startSwarm(canvasRef.current) : undefined;
    }

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
