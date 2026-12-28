"use client";
import { useEffect, useState } from "react";

let visited = false;

/** Re-mounts on every navigation, which replays the page-change sheet. Skipped on the first load. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [sheet] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  return (
    <>
      {sheet && <div aria-hidden className="page-sheet pointer-events-none fixed inset-0 z-50 border-b-24 border-paper bg-ink" />}
      <div className={sheet ? "visited" : undefined}>{children}</div>
    </>
  );
}
