"use client";

import { useEffect, useRef, useState } from "react";

// Silent loop cut from the Pennington :30. It starts only when the visitor
// has no reduced-motion preference, and can always be paused.
export default function HeroLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="loop">
      <video
        ref={ref}
        src="/videos/hero-loop.mp4"
        poster="/videos/hero-loop-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Scenes from a Pennington lawn and garden commercial"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <figcaption>
        <span>
          Pennington, &ldquo;Grow from a New Angle.&rdquo; From Dan&rsquo;s time
          at Central Garden &amp; Pet.
        </span>
        <button type="button" onClick={toggle}>
          {playing ? "Pause video" : "Play video"}
        </button>
      </figcaption>
    </figure>
  );
}
