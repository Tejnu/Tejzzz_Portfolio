"use client";
import { Pause, Play } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { PlayFilm } from "../film/PlayFilm";
import { pillClass, Roll } from "../ui";

export interface ReelFilm {
  title: string;
  duration?: string;
  /** Full film with sound. */
  video: string;
  poster: string;
  /** Silent background versions. */
  loop: string;
  loopSmall: string;
}

/** When the opening sequence uncovers the background (.photo-open in globals.css). */
const REVEAL_AT = 2300;

const Reel = createContext<{ films: ReelFilm[]; at: number; setAt: (n: number) => void }>({ films: [], at: 0, setAt: () => {} });

/** Shares which film is showing between the background and the "Watch with sound" button. */
export function HeroReel({ films, children }: { films: ReelFilm[]; children: React.ReactNode }) {
  const [at, setAt] = useState(0);
  return <Reel value={{ films, at, setAt }}>{children}</Reel>;
}

/**
 * Plays every film silently behind the homepage opening, one after the other, then starts again.
 * The still under it shows first, and stays for visitors who prefer reduced motion or have data
 * saving on. Pauses off screen and behind dialogs.
 */
export function ReelBackground() {
  const { films, at, setAt } = useContext(Reel);
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const stopped = useRef(false);
  const current = useRef(0);
  const sync = useRef(() => {});

  useEffect(() => {
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const videos = [...box.current!.querySelectorAll("video")];
    const small = matchMedia("(max-width: 767px)").matches;
    const broken = new Set<number>();
    const load = (i: number) => {
      if (!videos[i].src) videos[i].src = small ? films[i].loopSmall : films[i].loop;
    };
    let onScreen = true;
    let started = false;
    sync.current = () => {
      const covered = document.documentElement.style.overflow === "hidden";
      const v = videos[current.current];
      if (started && onScreen && !covered && !stopped.current) v.play().catch(() => {});
      else v.pause();
    };

    /** Moves to the next film that loads. With only one, that is the same film again. */
    const next = () => {
      for (let step = 1; step <= films.length; step++) {
        const i = (current.current + step) % films.length;
        if (broken.has(i)) continue;
        load(i);
        videos[i].currentTime = 0;
        current.current = i;
        sync.current();
        return;
      }
    };
    const listeners = videos.map((v, i) => {
      const playing = () => {
        if (i !== current.current) return;
        setVisible(true);
        setAt(i);
        // Fetch the following film now, so the change is seamless.
        load((i + 1) % films.length);
      };
      const ended = () => i === current.current && next();
      const error = () => {
        broken.add(i);
        if (i === current.current) next();
      };
      v.addEventListener("playing", playing);
      v.addEventListener("ended", ended);
      v.addEventListener("error", error);
      return () => {
        v.removeEventListener("playing", playing);
        v.removeEventListener("ended", ended);
        v.removeEventListener("error", error);
        v.pause();
      };
    });

    load(0);
    const timer = setTimeout(() => {
      started = true;
      sync.current();
    }, Math.max(0, REVEAL_AT - performance.now()));
    const seen = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync.current();
    });
    seen.observe(box.current!);
    // Dialogs lock the page by setting this style (see lockScroll).
    const locked = new MutationObserver(() => sync.current());
    locked.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    return () => {
      clearTimeout(timer);
      seen.disconnect();
      locked.disconnect();
      listeners.forEach((off) => off());
    };
  }, [films, setAt]);

  const toggle = () => {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
    sync.current();
  };

  return (
    <>
      <div ref={box} aria-hidden className="absolute inset-0 -z-10">
        {films.map((f, i) => (
          <video
            key={f.loop}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className={`absolute inset-0 size-full object-cover ${visible && i === at ? "" : "opacity-0"} ${i === 0 && at === 0 ? "transition-opacity duration-700" : ""}`}
          />
        ))}
      </div>
      {visible && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background films" : "Pause background films"}
          className="absolute right-3 bottom-3 z-10 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-paper hover:text-ink md:right-4 md:bottom-4"
        >
          {paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
        </button>
      )}
    </>
  );
}

/** Opens whichever film is showing, with sound. */
export function ReelButton() {
  const { films, at } = useContext(Reel);
  const film = films[at];
  return (
    <div className="flex flex-col items-end gap-2">
      <PlayFilm label="Watch with sound" film={{ title: film.title, meta: film.duration ?? "", video: film.video, poster: film.poster }}>
        <span className={pillClass}>
          <Roll>Watch with sound</Roll>
        </span>
      </PlayFilm>
      <p className="type-small pr-1">
        {film.title} {films.length > 1 && <span className="opacity-70">({at + 1}/{films.length})</span>}
      </p>
    </div>
  );
}
