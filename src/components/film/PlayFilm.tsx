"use client";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { parseVideo } from "@/lib/video";
import { useModal } from "../motion/useModal";
import { VideoPlayer } from "./VideoPlayer";

interface Film {
  title: string;
  meta: string;
  video: string;
  poster: string;
}

/** Turns whatever it wraps into a button that opens the film full screen. Nothing loads from YouTube or Vimeo before that. */
export function PlayFilm({
  film,
  children,
  className = "",
  label = "Play film",
}: {
  film: Film;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" data-cursor="Play" aria-label={`${label}: ${film.title}`} onClick={() => setOpen(true)} className={`group block w-full text-left ${className}`}>
        {children}
      </button>
      <AnimatePresence>{open && <Screen film={film} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function Screen({ film, onClose }: { film: Film; onClose: () => void }) {
  const ref = useModal();
  const source = parseVideo(film.video);

  return (
    <motion.dialog
      ref={ref}
      aria-label={`Film: ${film.title}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 flex h-dvh w-screen flex-col bg-ink text-paper"
      // Opens from the middle like a shutter.
      initial={{ clipPath: "inset(50% 0% 50% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(50% 0% 50% 0%)" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 pr-2 pl-5 md:pl-6">
        <p className="type-small min-w-0 truncate">
          {film.title} <span className="text-mute">{film.meta}</span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close film"
          className="flex size-12 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-paper hover:text-ink"
        >
          <X size={22} />
        </button>
      </div>
      <div className="min-h-0 flex-1 md:px-6 md:pb-6">
        {source?.kind === "embed" && (
          <iframe
            src={source.url}
            title={film.title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full"
          />
        )}
        {source?.kind === "file" && <VideoPlayer src={source.url} poster={film.poster} title={film.title} />}
        {!source && (
          <p className="type-title flex size-full items-center justify-center text-mute">This video link isn’t recognised.</p>
        )}
      </div>
    </motion.dialog>
  );
}
