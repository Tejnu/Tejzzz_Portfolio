"use client";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** Freezes page scroll behind the lightbox, player and menu. Returns the undo. */
export function lockScroll() {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
  return () => {
    document.documentElement.style.overflow = "";
    lenis?.start();
  };
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo(0, 0);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Drop any leftover glide so a new page starts still.
  useEffect(() => {
    lenis?.resize();
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
