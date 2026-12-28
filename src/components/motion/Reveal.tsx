"use client";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Lifts content into place the first time it is seen. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Oversized heading whose letters rise one after another. */
export function LetterTitle({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`type-giant ${className}`}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="-mb-[0.24em] block overflow-hidden pt-[0.06em] pb-[0.24em]"
        initial="down"
        whileInView="up"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.035 }}
      >
        {text.split(" ").map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap not-last:mr-[0.2em]">
            {[...word].map((c, i) => (
              <motion.span
                key={i}
                data-reveal
                className="inline-block"
                variants={{ down: { y: "110%" }, up: { y: "0%", transition: { duration: 0.9, ease } } }}
              >
                {c}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
