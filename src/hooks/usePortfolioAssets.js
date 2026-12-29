import { useEffect, useState } from "react";
import music from "../assets/music.mp3";
import graduation from "../assets/wisuda.jpg";
import { certifications } from "../data/certifications";

function decodeImage(source) {
  const image = new Image();
  image.src = source;
  return image.decode();
}

async function waitForFonts(signal) {
  // The non-blocking font stylesheet may register its faces after React mounts.
  if (document.readyState !== "complete") {
    await new Promise(resolve => window.addEventListener("load", resolve, { once: true, signal }));
  }
  await document.fonts?.ready;
}

export default function usePortfolioAssets() {
  const [progress, setProgress] = useState(0);
  const [musicSrc, setMusicSrc] = useState();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let trackUrl;

    // Download the entire track once. The player reuses these bytes after the fade.
    async function preloadTrack() {
      try {
        const response = await fetch(music, { signal });
        if (!response.ok) throw new Error("Audio download failed");
        const file = await response.blob();
        if (signal.aborted) return;
        trackUrl = URL.createObjectURL(file);
        setMusicSrc(trackUrl);
      } catch {
        // Keep the native player usable if the preliminary download fails.
        if (!signal.aborted) setMusicSrc(music);
      }
    }

    const images = Array.from(document.querySelectorAll("main img"));
    const certificateImages = new Set(certifications.flatMap(
      ({ thumbnail, image, courseDetails }) => [thumbnail, image, courseDetails].filter(Boolean)
    ));
    images.forEach(image => certificateImages.delete(image.getAttribute("src")));
    const tasks = [
      ...images.map(image => image.decode()),
      ...Array.from(certificateImages, decodeImage),
      decodeImage(graduation),
      decodeImage("/rocket.svg"),
      waitForFonts(signal),
      preloadTrack(),
      import("../components/ExperienceDialog"),
      import("../components/SpecialtiesDialog"),
      import("../components/EducationDialog"),
      import("../components/AIChatBox"),
      import("../components/gooeyNavMotion"),
    ];

    let completed = 0;
    const settled = () => {
      if (!signal.aborted) setProgress(Math.round(++completed * 100 / tasks.length));
    };
    // A missing asset must not prevent access to the rest of the portfolio.
    tasks.forEach(task => task.then(settled, settled));

    return () => {
      controller.abort();
      if (trackUrl) URL.revokeObjectURL(trackUrl);
    };
  }, []);

  return { progress, musicSrc };
}
