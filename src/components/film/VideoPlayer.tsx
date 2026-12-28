"use client";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Player for self-hosted files. Space or K plays, M mutes, F goes full screen, arrows seek. */
export function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [idle, setIdle] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toggle = () => {
    const v = video.current!;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const seek = (t: number) => {
    const v = video.current!;
    if (Number.isFinite(v.duration)) v.currentTime = Math.min(Math.max(t, 0), v.duration);
  };
  const mute = () => {
    video.current!.muted = !video.current!.muted;
  };
  const full = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (wrap.current?.requestFullscreen) wrap.current.requestFullscreen();
    // iPhones only allow the video element itself to go full screen.
    else (video.current as unknown as { webkitEnterFullscreen?: () => void })?.webkitEnterFullscreen?.();
  };
  const wake = () => {
    setIdle(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIdle(true), 2200);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // Listen on the whole dialog, so shortcuts work wherever focus is inside it.
  useEffect(() => {
    const host = wrap.current?.closest("dialog");
    const onKey = (e: KeyboardEvent) => {
      const v = video.current;
      if (!v || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "k" || (e.key === " " && !(e.target instanceof HTMLButtonElement))) toggle();
      else if (e.key === "m") mute();
      else if (e.key === "f") full();
      else if (e.key === "ArrowRight") seek(v.currentTime + 5);
      else if (e.key === "ArrowLeft") seek(v.currentTime - 5);
      else return;
      e.preventDefault();
      wake();
    };
    host?.addEventListener("keydown", onKey);
    return () => host?.removeEventListener("keydown", onKey);
  }, []);

  if (failed) {
    return <p className="type-title flex size-full items-center justify-center text-mute">This video could not be loaded.</p>;
  }

  const hide = playing && idle;
  const button = "flex size-11 items-center justify-center rounded-full transition-colors hover:bg-paper hover:text-ink";

  return (
    <div
      ref={wrap}
      onPointerMove={wake}
      onFocus={wake}
      className={`relative size-full bg-ink ${hide ? "cursor-none" : ""}`}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        autoPlay
        playsInline
        aria-label={title}
        className="size-full object-contain"
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setLength(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
        onError={() => setFailed(true)}
      />
      <div className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-ink/70 px-3 py-2 transition-opacity duration-300 ${hide ? "opacity-0" : ""}`}>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={button}>
          {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        <span className="type-small w-24 tabular-nums">
          {clock(time)} / {clock(length)}
        </span>
        <input
          type="range"
          aria-label="Seek"
          aria-valuetext={clock(time)}
          min={0}
          max={length || 1}
          step={0.1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          className="h-11 min-w-0 flex-1 cursor-pointer accent-red"
        />
        <button type="button" onClick={mute} aria-label={muted ? "Unmute" : "Mute"} className={button}>
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <button type="button" onClick={full} aria-label="Full screen" className={button}>
          <Maximize size={20} />
        </button>
      </div>
    </div>
  );
}
