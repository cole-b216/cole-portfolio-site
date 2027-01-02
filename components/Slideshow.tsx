"use client";
import { useEffect, useState } from "react";
import Media from "./Media";

type SlideshowProps = { slides: string[] };

export default function Slideshow({ slides }: SlideshowProps) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, [paused, slides.length]);
  return (
    <aside className="slides">
      <Media src={slides[i]} alt={`photo ${i + 1}`} />
      <button className="pixel-btn" onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"}
      </button>
      <button
        className="pixel-btn"
        onClick={() => setI((i + 1) % slides.length)}
      >
        Next
      </button>
    </aside>
  );
}
