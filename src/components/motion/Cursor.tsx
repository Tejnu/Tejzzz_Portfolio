"use client";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Mode = "hidden" | "dot" | "link";

/**
 * The white dot that replaces the mouse pointer. Its dark edge keeps it visible on white. Over links
 * it grows and inverts so the text shows through, and over anything with a data-cursor label it
 * becomes a pill. Mouse only: touch screens never see it, and
 * text fields keep the normal text cursor.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("hidden");
  const [label, setLabel] = useState("");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const px = useSpring(x, { stiffness: 500, damping: 42 });
  const py = useSpring(y, { stiffness: 500, damping: 42 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let dialog: Element | null = null;

    // A popover joins the browser's top layer, the only way to draw above an open dialog. The layer
    // stacks in opening order, so it has to be reopened after each new dialog.
    const raise = () => {
      ref.current?.hidePopover?.();
      ref.current?.showPopover?.();
    };
    raise();

    const read = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      setLabel(el?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
      if (el?.closest("iframe, textarea, input:not([type=range], [type=radio])")) setMode("hidden");
      else setMode(el?.closest("a, button, label, summary, input") ? "link" : "dot");
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("dot-cursor");
      const open = document.querySelector("dialog[open]");
      if (open !== dialog) {
        dialog = open;
        raise();
      }
      x.set(e.clientX);
      y.set(e.clientY);
      read(e.target);
    };
    const leave = () => setMode("hidden");
    const clear = () => setLabel("");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("click", clear);
    addEventListener("scroll", clear, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("dot-cursor");
      removeEventListener("pointermove", move);
      removeEventListener("click", clear);
      removeEventListener("scroll", clear);
      root.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  const pill = label && mode !== "hidden";

  return (
    <div
      ref={ref}
      popover="manual"
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-70 m-0 h-auto w-auto overflow-hidden border-0 bg-transparent p-0 ${!pill && mode === "link" ? "mix-blend-difference" : ""}`}
    >
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <motion.span
          className={`absolute -top-1.75 -left-1.75 block size-3.5 rounded-full bg-paper ${mode === "link" ? "" : "shadow-[0_0_0_1.5px_rgb(0_0_0/0.55)]"}`}
          initial={{ scale: 0 }}
          animate={{ scale: pill || mode === "hidden" ? 0 : mode === "link" ? 2.6 : 1 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
      <motion.div className="absolute top-0 left-0" style={{ x: px, y: py }}>
        <AnimatePresence>
          {pill && (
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
    </div>
  );
}
