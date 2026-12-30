import { useEffect, useRef, useState } from "react";
import music from "../assets/music.mp3";
import graduation from "../assets/wisuda.jpg";
import { certifications } from "../data/certifications";
import { starTiles } from "../data/starTiles";
import { portfolioModules } from "../portfolioModules";

function collectImages() {
  // Reuse the browser's requests for the hero, About cards and all project posters.
  const images = new Map();
  for (const image of document.images) {
    const src = image.currentSrc || image.src;
    if (src) images.set(src, image);
  }

  // Backgrounds, closed dialogs and later certificate pages can be absent from the DOM.
  const extras = [
    graduation,
    ...starTiles,
    ...Array.from(document.querySelectorAll('link[rel~="icon"]'), link => link.href),
    ...certifications.flatMap(entry => [entry.thumbnail, entry.image, entry.courseDetails]),
  ];
  for (const source of extras) {
    if (!source) continue;
    const src = new URL(source, document.baseURI).href;
    if (images.has(src)) continue;
    const image = new Image();
    image.src = src;
    images.set(src, image);
  }
  return [...images.values()];
}

async function loadInterface(signal) {
  // Vite inserts stylesheets for split bundles after the initial window load.
  await Promise.all(Object.values(portfolioModules).map(load => load()));
  if (signal.aborted) return;
  if (document.readyState !== "complete") {
    await new Promise(resolve => window.addEventListener("load", resolve, { once: true, signal }));
  }
  for (const link of document.querySelectorAll('link[rel~="stylesheet"]')) {
    // A failed same-origin request can leave an empty CSSStyleSheet in Chromium.
    if (!link.sheet?.cssRules.length) throw new Error(`Stylesheet unavailable: ${link.href}`);
  }
  // fonts.ready alone can resolve when a font failed or is only used in a closed dialog.
  await Promise.all(Array.from(document.fonts, face => face.load()));
  await document.fonts.ready;
}

async function download(source, signal) {
  const response = await fetch(source, { signal });
  if (!response.ok) throw new Error(`${response.status} fetching ${source}`);
  const file = await response.blob();
  if (!file.size) throw new Error(`Empty file: ${source}`);
  return file;
}

async function loadDocument(source, signal) {
  const file = await download(source, signal);
  // An SPA fallback can return the HTML shell with status 200 for a missing PDF.
  if (await file.slice(0, 5).text() !== "%PDF-") throw new Error(`Invalid PDF: ${source}`);
}

async function loadTrack(audio, signal) {
  const file = await download(music, signal);
  if (signal.aborted) return;
  const url = URL.createObjectURL(file);
  signal.addEventListener("abort", () => URL.revokeObjectURL(url), { once: true });

  // Check the downloaded bytes in the same player that will start after the fade.
  await new Promise((resolve, reject) => {
    audio.addEventListener("loadedmetadata", resolve, { once: true, signal });
    audio.addEventListener("error", () => reject(audio.error), { once: true, signal });
    audio.src = url;
    audio.load();
  });
}

export default function usePortfolioAssets() {
  const [progress, setProgress] = useState(0);
  const [failure, setFailure] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const documents = new Set(certifications.map(entry => entry.pdf).filter(Boolean));
    const tasks = [
      ...collectImages().map(image => ["an image", () => image.decode()]),
      ...Array.from(documents, src => ["a certificate PDF", () => loadDocument(src, signal)]),
      ["the interface", () => loadInterface(signal)],
      ["background music", () => loadTrack(audioRef.current, signal)],
    ];

    let completed = 0;
    async function run([label, load]) {
      try {
        await load();
        if (!signal.aborted) setProgress(Math.floor(++completed * 100 / tasks.length));
      } catch (error) {
        if (signal.aborted) return;
        controller.abort();
        console.error(`Could not load ${label}`, error);
        setFailure(label);
      }
    }

    // StrictMode may immediately clean up the first mount. Avoid starting duplicate downloads.
    queueMicrotask(() => {
      if (!signal.aborted) tasks.forEach(run);
    });
    return () => controller.abort();
  }, []);

  return { progress, failure, audioRef };
}
