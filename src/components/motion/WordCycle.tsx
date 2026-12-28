"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Oversized heading that swaps between words, letter by letter. */
export function WordCycle({ words, label }: { words: string[]; label: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref);
  const still = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || still) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [inView, still, words.length]);

  return (
    <h2 ref={ref} className="type-giant relative h-[1.05em] overflow-hidden whitespace-nowrap">
      <span className="sr-only">{label}</span>
      <AnimatePresence initial={false}>
        <motion.span key={i} aria-hidden className="absolute top-[0.06em] left-0" initial="in" animate="on" exit="out">
          {[...words[i]].map((c, n) => (
            <motion.span
              key={n}
              className="inline-block"
              variants={{ in: { y: "115%" }, on: { y: "0%" }, out: { y: "-115%" } }}
              transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: n * 0.03 }}
            >
              {c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </h2>
  );
}
