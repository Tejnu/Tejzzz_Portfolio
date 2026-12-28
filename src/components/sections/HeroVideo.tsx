"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** When the opening sequence uncovers the background (.photo-open in globals.css). */
const REVEAL_AT = 2300;

/**
 * Silent looping film behind the homepage opening. The still under it shows first, and stays for
 * visitors who prefer reduced motion or have data saving on. Pauses off screen and behind dialogs.
 */
export function HeroVideo({ src, small }: { src: string; small: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const v = ref.current!;
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    v.src = matchMedia("(max-width: 767px)").matches ? small : src;
    let onScreen = true;
    let started = false;
    const sync = () => {
      const covered = document.documentElement.style.overflow === "hidden";
      if (started && onScreen && !covered && !stopped.current) v.play().catch(() => {});
      else v.pause();
    };
    const timer = setTimeout(() => {
      started = true;
      sync();
    }, Math.max(0, REVEAL_AT - performance.now()));
    const seen = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    seen.observe(v);
    // Dialogs lock the page by setting this style (see lockScroll).
    const locked = new MutationObserver(sync);
    locked.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    return () => {
      clearTimeout(timer);
      seen.disconnect();
      locked.disconnect();
    };
  }, [src, small]);

  const toggle = () => {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
    if (stopped.current) ref.current?.pause();
    else ref.current?.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setVisible(true)}
        className={`absolute inset-0 -z-10 size-full object-cover transition-opacity duration-700 ${visible ? "" : "opacity-0"}`}
      />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background film" : "Pause background film"}
          className="absolute right-3 bottom-3 z-10 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-paper hover:text-ink md:right-4 md:bottom-4"
        >
          {paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
        </button>
      )}
    </>
  );
}
