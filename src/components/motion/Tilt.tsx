"use client";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

const spring = { stiffness: 120, damping: 20 };

/** Turns its content towards the pointer in 3D. Children can use translateZ to float above it. */
export function Tilt({ children, max = 7, className = "" }: { children: React.ReactNode; max?: number; className?: string }) {
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring);
  return (
    <div
      className={`perspective-[1000px] ${className}`}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div className="transform-3d" style={{ rotateX, rotateY }}>
        {children}
      </motion.div>
    </div>
  );
}

/** The red wordmark's tilt: follows the pointer anywhere on screen, and leans back as the page scrolls. */
export function HeroTilt({ children }: { children: React.ReactNode }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), spring);
  const lean = useSpring(useTransform(py, [-0.5, 0.5], [12, -12]), spring);
  const rotateX = useTransform(() => lean.get() + Math.min(scrollY.get() / 14, 50));

  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set(e.clientX / innerWidth - 0.5);
      py.set(e.clientY / innerHeight - 0.5);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [still, px, py]);

  return (
    <div className="pointer-events-none perspective-[1100px]">
      <motion.div style={still ? undefined : { rotateX, rotateY }}>{children}</motion.div>
    </div>
  );
}
