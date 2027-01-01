"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import type { FilmPlaceholder, Project } from "@/content/types";
import { parseVideo } from "@/lib/video";
import { Picture } from "../media/Picture";
import { PlayFilm } from "./PlayFilm";

type Slide = { film: Project } | { slot: FilmPlaceholder };

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Films on a 3D arc. Drag, use the arrow keys or the buttons; the front film plays on click.
 * Self-hosted films also preview silently on hover.
 */
export function FilmDeck({ films, slots }: { films: Project[]; slots: FilmPlaceholder[] }) {
  const slides: Slide[] = [...films.map((film) => ({ film })), ...slots.map((slot) => ({ slot }))];
  const count = slides.length;
  const [at, setAt] = useState(0);
  const dragged = useRef(false);
  const go = (d: number) => setAt((n) => (n + d + count) % count);

  /** Shortest way round from the front slide, so the arc has no ends. */
  const offset = (i: number) => {
    const d = (i - at + count) % count;
    return d > count / 2 ? d - count : d;
  };

  const front = slides[at];
  const title = "film" in front ? front.film.title : front.slot.category;
  const button = "flex size-12 items-center justify-center rounded-full border-2 border-paper transition-colors hover:bg-paper hover:text-ink";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Films"
      onKeyDown={(e) => {
        if (!e.currentTarget.contains(e.target as Node) || count < 2) return;
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
        else return;
        e.preventDefault();
      }}
    >
      <motion.div
        className="deck touch-pan-y select-none"
        onPanStart={() => {
          dragged.current = true;
        }}
        onPanEnd={(_, info) => {
          if (count > 1 && Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) go(info.offset.x < 0 ? 1 : -1);
          // The click that ends a drag arrives after this, and shouldn't open the film.
          setTimeout(() => {
            dragged.current = false;
          }, 0);
        }}
        onClickCapture={(e) => {
          if (!dragged.current) return;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {slides.map((s, i) => {
          const d = offset(i);
          const name = "film" in s ? s.film.title : `${s.slot.category} (placeholder)`;
          return (
            <div
              key={"film" in s ? s.film.slug : s.slot.category}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${name}`}
              className="deck-slide"
              style={{ "--d": d, "--a": Math.abs(d), zIndex: count - Math.abs(d) } as React.CSSProperties}
            >
              {d === 0 ? (
                "film" in s ? <FrontFilm film={s.film} /> : <Slot />
              ) : (
                <button type="button" tabIndex={-1} aria-label={`Show ${name}`} onClick={() => setAt(i)} className="block size-full">
                  {"film" in s ? <Picture photo={s.film.cover} fill sizes="(max-width: 768px) 84vw, 62vw" frame={[4 / 3, 16 / 9]} decorative className="object-cover" /> : <Slot />}
                </button>
              )}
            </div>
          );
        })}
      </motion.div>

      <div className="gutter grid items-start gap-6 pt-8 md:grid-cols-[1fr_2fr_1fr] md:pt-10">
        <p className="type-title tabular-nums max-md:hidden">
          {two(at + 1)} <span className="text-mute">/ {two(count)}</span>
        </p>
        <div aria-live="polite" className="text-center">
          <h2 className="type-heading">
            {"film" in front ? (
              <Link href={`/work/${front.film.slug}`} className="underline-offset-8 hover:underline">
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>
          <p className="type-small mt-3">{"film" in front ? [front.film.category, front.film.year].filter(Boolean).join(", ") : "Placeholder"}</p>
          <p className="type-body mx-auto mt-2 max-w-md text-mute">{"film" in front ? front.film.description : front.slot.description}</p>
        </div>
        {count > 1 && (
          <div className="flex justify-center gap-2 md:justify-end">
            <button type="button" onClick={() => go(-1)} aria-label="Previous film" className={button}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next film" className={button}>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Slot() {
  return (
    <span className="hatch flex size-full items-center justify-center rounded-frame border border-line">
      <span className="type-label text-soft">Placeholder</span>
    </span>
  );
}

function FrontFilm({ film }: { film: Project }) {
  const preview = useRef<HTMLVideoElement>(null);
  const source = parseVideo(film.video);
  const meta = [film.category, film.year].filter(Boolean).join(", ");
  return (
    <div
      className="size-full"
      onPointerEnter={(e) => e.pointerType === "mouse" && preview.current?.play().catch(() => {})}
      onPointerLeave={() => preview.current?.pause()}
    >
      <PlayFilm film={{ title: film.title, meta, video: film.video!, poster: film.cover.src }} className="h-full">
        <span className="absolute inset-0 overflow-hidden rounded-frame">
          <Picture photo={film.cover} fill sizes="(max-width: 768px) 84vw, 62vw" frame={[4 / 3, 16 / 9]} preload decorative className="object-cover" />
          {source?.kind === "file" && (
            <video
              ref={preview}
              src={source.url}
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          <span className="absolute inset-x-0 bottom-0 flex h-7 items-center justify-between bg-paper px-4 text-base font-semibold text-ink transition-[height] duration-500 ease-out group-hover:h-14">
            <span>Play film</span>
            <span>{film.duration}</span>
          </span>
        </span>
      </PlayFilm>
    </div>
  );
}
