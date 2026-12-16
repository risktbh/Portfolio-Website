import { createRenderer, MAX_DROPS } from "./gooeyNavRenderer";

const ANIMATION_TIME = 0.56;
const TIME_VARIANCE = 0.18;
const SPREAD = 32;
const PARTICLE_COUNT = 12;
const TINTS = [
  [0.39, 0.4, 0.95], // indigo
  [0.29, 0.34, 0.9],
  [0.13, 0.46, 0.83], // sky
  [0.45, 0.34, 0.92], // violet
];

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const travelEase = (x) => {
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};

const bezier = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

export function createGooeyNav(canvas, list, initialIndex) {
  const renderer = createRenderer(canvas);
  if (!renderer) return null;

  let rects = [];
  let target = initialIndex;
  const pills = new Map();
  const drops = [];
  const hover = { x: 0, y: 0, w: 0, h: 0, alpha: 0, index: -1 };
  let raf = 0;
  let last = 0;

  const pill = (index) => {
    if (!pills.has(index)) pills.set(index, { mass: 0, scale: 0, velocity: 0, outgoing: 0 });
    return pills.get(index);
  };

  const shape = (index, amount) => {
    const rect = rects[index];
    if (!rect || amount <= 0.002) return null;
    const h = rect.h * Math.min(1.08, 0.42 + 0.58 * Math.sqrt(Math.max(0, amount)));
    const w = Math.max(h, rect.w * Math.max(0, amount) ** 0.75);
    return { x: rect.x + rect.w / 2 - w / 2, y: rect.y + rect.h / 2 - h / 2, w, h };
  };

  const plan = (drop, index, now, fresh) => {
    const rect = rects[index];
    if (!rect) return;
    const ex = rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.45;
    const ey = rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.2;
    const variance = (Math.random() - 0.5) * TIME_VARIANCE;
    const duration = Math.max(0.15, ANIMATION_TIME * (0.62 + Math.random() * 0.32) + variance * 0.6);
    const out = Math.random() * Math.PI * 2;
    const into = Math.random() * Math.PI * 2;
    const burst = SPREAD * (0.7 + Math.random() * 0.6);
    const swing = SPREAD * (0.55 + Math.random() * 0.55);
    const carry = Math.min(duration / 3, 0.12, SPREAD / Math.max(1, Math.hypot(drop.vx, drop.vy)));
    // Keep the vertical arc inside the sticky header, even when switching mid-flight.
    const center = rect.y + rect.h / 2;
    const rise = rect.h * 0.7;
    const launchY = fresh ? center + Math.sin(out) * rise : drop.y + drop.vy * carry;
    drop.index = index;
    drop.start = now;
    drop.duration = duration;
    drop.path = [
      drop.x,
      drop.y,
      fresh ? drop.x + Math.cos(out) * burst * 1.6 : drop.x + drop.vx * carry,
      Math.min(center + rise, Math.max(center - rise, launchY)),
      ex + Math.cos(into) * swing * 1.5,
      center + Math.sin(into) * rise,
      ex,
      ey
    ];
  };

  const emit = (from, to, now) => {
    const source = pills.get(from);
    const rect = rects[from];
    if (!source || !rect || !rects[to]) return;
    const available = source.mass - source.outgoing;
    if (available <= 0.002) return;
    const room = MAX_DROPS - drops.length;
    const count = Math.min(room, Math.max(1, Math.round(PARTICLE_COUNT * available)));
    if (count <= 0) return;
    const stagger = ANIMATION_TIME * 1000 * 0.16;
    for (let i = 0; i < count; i++) {
      const mass = available / count;
      source.outgoing += mass;
      drops.push({
        x: rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.6,
        y: rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.3,
        vx: 0,
        vy: 0,
        mass,
        size: 0.8 + Math.random() * 0.4,
        given: 0,
        source: from,
        index: to,
        leave: now + Math.random() * stagger,
        emerged: 0,
        absorbed: 0,
        state: "waiting",
        tint: TINTS[Math.floor(Math.random() * TINTS.length)]
      });
    }
  };

  const render = () => {
    const boxes = [];
    for (const [index, state] of pills) {
      const box = shape(index, state.scale);
      if (box) boxes.push(box);
    }
    renderer.draw(boxes, drops, hover, rects[target].h);
  };

  const frame = (now) => {
    raf = 0;
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    const emergeTime = 0.09;
    const absorbTime = 0.12;

    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      if (drop.state === "waiting") {
        if (now < drop.leave) continue;
        drop.state = "flying";
        plan(drop, drop.index, now, true);
      }
      if (drop.state === "flying") {
        drop.emerged = Math.min(1, drop.emerged + dt / emergeTime);
        const source = pills.get(drop.source);
        if (source && drop.given < drop.mass) {
          const step = Math.min(drop.mass * (dt / emergeTime), drop.mass - drop.given);
          source.mass = Math.max(0, source.mass - step);
          source.outgoing = Math.max(0, source.outgoing - step);
          drop.given += step;
        }
        const t = clamp01((now - drop.start) / 1000 / drop.duration);
        const eased = travelEase(t);
        const [x0, y0, x1, y1, x2, y2, x3, y3] = drop.path;
        const x = bezier(x0, x1, x2, x3, eased);
        const y = bezier(y0, y1, y2, y3, eased);
        if (dt > 0) {
          drop.vx = (x - drop.x) / dt;
          drop.vy = (y - drop.y) / dt;
        }
        drop.x = x;
        drop.y = y;
        if (t >= 1) drop.state = "absorbing";
      }
      if (drop.state === "absorbing") {
        const step = Math.min(1 - drop.absorbed, dt / absorbTime);
        drop.absorbed += step;
        drop.vx *= 0.8;
        drop.vy *= 0.8;
        const host = pill(drop.index);
        host.mass = Math.min(1, host.mass + drop.mass * step);
        if (drop.absorbed >= 1) drops.splice(i, 1);
      }
    }

    // Complete the mass transfer even if rapid retargeting exhausted the drop pool.
    if (!drops.length) {
      for (const [index, state] of pills) {
        state.mass = index === target ? 1 : 0;
        state.outgoing = 0;
      }
    }

    const zeta = 0.66;
    const omega = 26;
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / steps;
    for (const [index, state] of pills) {
      for (let n = 0; n < steps; n++) {
        state.velocity += (omega * omega * (state.mass - state.scale) - 2 * zeta * omega * state.velocity) * h;
        state.scale += state.velocity * h;
      }
      if (index !== target && state.mass <= 0.002 && state.outgoing <= 0.002 && Math.abs(state.scale) < 0.004) {
        pills.delete(index);
      }
    }

    if (hover.index >= 0 && rects[hover.index]) {
      const rect = rects[hover.index];
      const k = 1 - Math.exp(-dt / 0.06);
      hover.x += (rect.x + rect.w / 2 - hover.x) * k;
      hover.y += (rect.y + rect.h / 2 - hover.y) * k;
      hover.w += (rect.w - hover.w) * k;
      hover.h += (rect.h - hover.h) * k;
    }
    const hoverGoal = hover.index >= 0 && hover.index !== target ? 1 : 0;
    hover.alpha += (hoverGoal - hover.alpha) * (1 - Math.exp(-dt / 0.08));

    const host = pills.get(target);
    const resting =
      drops.length === 0 &&
      pills.size === 1 &&
      host &&
      Math.abs(host.mass - host.scale) < 0.0008 &&
      Math.abs(host.velocity) < 0.004;
    const hoverRect = rects[hover.index];
    const hovering =
      Math.abs(hoverGoal - hover.alpha) > 0.003 ||
      (hoverRect && Math.abs(hoverRect.x + hoverRect.w / 2 - hover.x) + Math.abs(hoverRect.w - hover.w) > 0.1);
    if (resting && !hovering) {
      host.mass = 1;
      host.scale = 1;
      host.velocity = 0;
      hover.alpha = hoverGoal;
      delete list.dataset.transferring;
    } else {
      raf = requestAnimationFrame(frame);
    }
    render();
  };

  const wake = () => {
    if (raf || !rects[target]) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const settle = (index) => {
    delete list.dataset.transferring;
    pills.clear();
    drops.length = 0;
    target = index;
    const state = pill(index);
    state.mass = 1;
    state.scale = 1;
    state.velocity = 0;
    render();
  };

  const go = (index) => {
    if (index === target) return;
    if (!rects[index]) {
      target = index;
      return;
    }
    const now = performance.now();
    target = index;
    pill(index);
    list.dataset.transferring = "";
    // Redirect droplets already in flight without losing their current velocity.
    for (const drop of drops) {
      drop.index = index;
      if (drop.state === "flying") plan(drop, index, now, false);
      if (drop.state === "absorbing") {
        drop.state = "flying";
        drop.mass *= 1 - drop.absorbed;
        drop.absorbed = 0;
        plan(drop, index, now, false);
      }
    }
    for (const from of pills.keys()) {
      if (from !== index) emit(from, index, now);
    }
    wake();
  };

  const onOver = (event) => {
    if (event.pointerType === "touch") return;
    const item = event.target.closest("[data-gooey-index]");
    if (!item || !list.contains(item)) return;
    const index = Number(item.dataset.gooeyIndex);
    const rect = rects[index];
    if (!rect) return;
    if (hover.alpha < 0.01) {
      hover.x = rect.x + rect.w / 2;
      hover.y = rect.y + rect.h / 2;
      hover.w = rect.w;
      hover.h = rect.h;
    }
    hover.index = index;
    wake();
  };

  const onLeave = () => {
    hover.index = -1;
    wake();
  };

  const measure = () => {
    const box = list.getBoundingClientRect();
    if (!box.width || !box.height) return;
    rects = Array.from(list.children, item => {
      const rect = item.getBoundingClientRect();
      return { x: rect.left - box.left, y: rect.top - box.top, w: rect.width, h: rect.height };
    });
    hover.alpha = 0;
    hover.index = -1;
    renderer.resize(box.width, box.height);
    settle(target);
  };

  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(list);
  list.addEventListener("pointerover", onOver);
  list.addEventListener("pointerleave", onLeave);

  return {
    go,
    dispose() {
      cancelAnimationFrame(raf);
      delete list.dataset.transferring;
      observer.disconnect();
      list.removeEventListener("pointerover", onOver);
      list.removeEventListener("pointerleave", onLeave);
      renderer.dispose();
    },
  };
}
