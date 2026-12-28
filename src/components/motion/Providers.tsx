"use client";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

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

  // Lenis keeps its own idea of the scroll position. Without this, the first scroll on a new page
  // would jump to where the last page was left. Back and forward return to where each page was.
  const shown = useRef(pathname);
  const wentBack = useRef(false);
  const places = useRef(new Map<string, number>());
  useEffect(() => {
    const onPop = () => {
      wentBack.current = true;
    };
    // Every way of following a link, keyboard included, starts with a click.
    const onClick = () => places.current.set(shown.current, window.scrollY);
    addEventListener("popstate", onPop);
    addEventListener("click", onClick, { capture: true });
    return () => {
      removeEventListener("popstate", onPop);
      removeEventListener("click", onClick, { capture: true });
    };
  }, []);
  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    const y = wentBack.current ? (places.current.get(pathname) ?? 0) : 0;
    wentBack.current = false;
    // A frame later, once the new page has its full height.
    const id = requestAnimationFrame(() => {
      if (!lenis) return window.scrollTo(0, y);
      lenis.resize();
      lenis.scrollTo(y, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
