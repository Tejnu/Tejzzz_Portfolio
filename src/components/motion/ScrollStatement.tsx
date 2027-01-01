"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Photo } from "@/content/types";
import { Picture } from "../media/Picture";

/** Words, or a small picture or silent clip set into the line like a word. */
export type StatementPart = { text: string } | { photo: Photo } | { video: string };

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const color = useTransform(progress, [from, to], ["#4d4d4d", "#ffffff"]);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** Opens from the middle as its place in the sentence lights up. Its space is always kept, so the words never move. */
function Inset({ part, progress, from, to }: { part: { photo: Photo } | { video: string }; progress: MotionValue<number>; from: number; to: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const clipPath = useTransform(progress, [from, to], ["inset(0% 50% 0% 50% round 0.1em)", "inset(0% 0% 0% 0% round 0.1em)"]);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  return (
    <span aria-hidden className="relative mr-[0.18em] inline-block h-[0.74em] w-[1.5em] overflow-hidden rounded-[0.1em] bg-[#1a1a1a] align-[-0.06em]">
      <motion.span style={{ clipPath }} className="absolute inset-0 block">
        {"photo" in part ? (
          <Picture photo={part.photo} fill sizes="250px" decorative className="object-cover object-[50%_35%]" />
        ) : (
          <video ref={ref} src={part.video} muted loop playsInline preload="metadata" tabIndex={-1} className="size-full object-cover" />
        )}
      </motion.span>
    </span>
  );
}

/** Oversized statement that lights up word by word, with work from the portfolio opening inside it. */
export function ScrollStatement({ parts, className }: { parts: StatementPart[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const units = parts.flatMap((p): (string | { photo: Photo } | { video: string })[] => ("text" in p ? p.text.split(" ") : [p]));
  return (
    <p ref={ref} className={className}>
      {units.map((u, i) => {
        const range = { progress: scrollYProgress, from: i / units.length, to: (i + 1) / units.length };
        return typeof u === "string" ? (
          <Word key={i} {...range}>
            {u}
          </Word>
        ) : (
          <Inset key={i} part={u} {...range} />
        );
      })}
    </p>
  );
}
