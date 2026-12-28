"use client";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** The "View" pill that trails the pointer over anything with a data-cursor attribute. */
export function CursorLabel() {
  const [label, setLabel] = useState("");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 42 });
  const sy = useSpring(y, { stiffness: 500, damping: 42 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const over = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      setLabel(over?.dataset.cursor ?? "");
    };
    const clear = () => setLabel("");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("click", clear);
    addEventListener("scroll", clear, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("click", clear);
      removeEventListener("scroll", clear);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-50" style={{ x: sx, y: sy }}>
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            className="absolute flex h-9 -translate-x-1/2 -translate-y-1/2 items-center rounded-full bg-paper px-4 text-lg font-bold whitespace-nowrap text-ink uppercase"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
