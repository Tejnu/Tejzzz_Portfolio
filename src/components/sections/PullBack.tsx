"use client";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/content/types";
import { Picture } from "../media/Picture";

export interface CameraScreen {
  /** Centre of the camera's screen in the photo, and its size, as fractions of the photo. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** How far the screen leans, in degrees. */
  lean: number;
}

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
const smooth = (n: number) => n * n * (3 - 2 * n);

/**
 * Opens inside the camera's own screen, playing the footage full screen, then scrolling pulls back
 * until the whole photograph is visible: the photographer, holding that camera.
 *
 * Two layers share one zoom. The photo is scaled up around the camera screen, and the footage is
 * scaled down onto it, so both stay sharp. Visitors who prefer reduced motion see the photo and text.
 */
export function PullBack({
  photo,
  screen,
  video,
  poster,
  children,
}: {
  photo: Photo;
  screen: CameraScreen;
  video: string;
  poster: Photo;
  children: React.ReactNode;
}) {
  const section = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const footage = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const draw = useCallback(() => {
    const w = world.current;
    const f = footage.current;
    if (!w || !f || !shade.current || !text.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const vw = w.parentElement!.clientWidth;
    const vh = w.parentElement!.clientHeight;
    const ratio = photo.width / photo.height;
    const tall = vw / vh < 0.9;
    // Resting photo: covers a wide screen; on a tall one it is cropped to the person and the camera.
    const W = tall ? Math.max(vw, Math.min(vw * 1.9, vh * 0.9)) : Math.max(vw, vh * ratio);
    const H = W / ratio;
    const left = tall ? Math.min(0, Math.max(vw - W, vw / 2 - W * 0.485)) : (vw - W) / 2;
    const restX = left + W * screen.x;
    const restY = H * screen.y;

    // Zoom at which the camera's screen fills the window, with a margin for its lean.
    const full = Math.max(vw / (W * screen.width), vh / (H * screen.height)) * 1.12;
    const p = scrollYProgress.get();
    const out = smooth(clamp((p - 0.06) / 0.62));
    const zoom = Math.pow(full, 1 - out);
    const near = (zoom - 1) / (full - 1);
    const cx = restX + (vw / 2 - restX) * near;
    const cy = restY + (vh / 2 - restY) * near;
    const turn = -screen.lean * near;

    w.style.width = `${W}px`;
    w.style.height = `${H}px`;
    w.style.transform = `translate(${cx}px, ${cy}px) rotate(${turn}deg) scale(${zoom}) translate(${-W * screen.x}px, ${-H * screen.y}px)`;
    // Nothing of the photo shows while the footage still covers the window.
    w.style.visibility = zoom > full * 0.96 ? "hidden" : "visible";

    f.style.width = `${W * screen.width * full}px`;
    f.style.height = `${H * screen.height * full}px`;
    f.style.transform = `translate(${cx}px, ${cy}px) rotate(${turn + screen.lean}deg) scale(${zoom / full}) translate(-50%, -50%)`;

    const arrive = clamp((p - 0.6) / 0.16);
    shade.current.style.opacity = String(arrive);
    text.current.style.opacity = String(arrive);
    text.current.style.transform = `translateY(${(1 - smooth(arrive)) * 60}px)`;
    text.current.style.pointerEvents = arrive < 0.5 ? "none" : "";
  }, [photo, screen, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", draw);

  useEffect(() => {
    draw();
    addEventListener("resize", draw);
    const clip = footage.current!.querySelector("video")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const near = new IntersectionObserver(
      ([e]) => {
        if (still) return;
        if (e.isIntersecting) clip.play().catch(() => {});
        else clip.pause();
      },
      { rootMargin: "20% 0px" },
    );
    near.observe(section.current!);
    return () => {
      removeEventListener("resize", draw);
      near.disconnect();
    };
  }, [draw]);

  return (
    <div ref={section} className="relative motion-safe:h-[320svh]">
      <div className="h-svh overflow-hidden bg-ink motion-safe:sticky motion-safe:top-0">
        <div ref={world} className="absolute top-0 left-0 h-full w-full origin-top-left motion-safe:will-change-transform">
          <Picture photo={photo} fill sizes="(max-width: 768px) 190vw, 100vw" className="object-cover object-[45%_0%]" />
        </div>
        <div ref={footage} aria-hidden className="absolute top-0 left-0 hidden origin-top-left overflow-hidden motion-safe:block">
          <video src={video} poster={poster.src} muted loop playsInline preload="metadata" tabIndex={-1} className="size-full object-cover" />
        </div>
        {/* Darkens the lower part, where the photo is already near black, so the text has solid ground. */}
        <div ref={shade} aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-ink/45 mask-[linear-gradient(to_top,#000_45%,transparent)]" />
        <div ref={text} className="gutter absolute inset-x-0 bottom-0 pb-8 md:pb-10">
          {children}
        </div>
      </div>
    </div>
  );
}
