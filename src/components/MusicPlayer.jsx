import { useEffect, useRef, useState } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

export default function MusicPlayer({ ready, musicSrc }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!ready || !musicSrc) return;
    const audio = audioRef.current;
    const controller = new AbortController();
    const { signal } = controller;

    // Some browsers only allow audible playback during a user gesture.
    const retry = (event) => {
      if (event.target.closest?.("[data-music-toggle]")) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      if (event.type === "keydown" && ["Tab", "Shift", "Escape"].includes(event.key)) return;
      if (audio.paused) audio.play().catch(() => {});
    };

    // Once started, never override a deliberate pause.
    audio.addEventListener("play", () => controller.abort(), { signal });
    audio.play().catch(error => {
      if (signal.aborted || error.name !== "NotAllowedError") return;
      window.addEventListener("click", retry, { signal });
      window.addEventListener("keydown", retry, { signal });
    });
    return () => controller.abort();
  }, [ready, musicSrc]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  };

  const toggleLabel = isPlaying ? "Pause background music" : "Play background music";

  return (
    <>
      <audio
        ref={audioRef}
        src={musicSrc}
        preload="auto"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />
      {ready && musicSrc && (
        <button
          type="button"
          data-music-toggle
          className="grid size-9 place-items-center rounded-full border border-indigo-400/50 bg-slate-900 text-indigo-200 hover:border-indigo-300 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-400"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={togglePlay}
        >
          {isPlaying ? <FaVolumeUp aria-hidden="true" /> : <FaVolumeMute aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
