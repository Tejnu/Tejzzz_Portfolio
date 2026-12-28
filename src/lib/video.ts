export type VideoSource =
  | { kind: "embed"; url: string }
  | { kind: "file"; url: string };

/** Turns a YouTube/Vimeo/file URL into something playable. Returns null if it isn't recognised. */
export function parseVideo(input?: string): VideoSource | null {
  if (!input) return null;
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(input)) return { kind: "file", url: input };

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    const id =
      host === "youtu.be"
        ? parts[0]
        : (url.searchParams.get("v") ??
          (["shorts", "embed", "live"].includes(parts[0]) ? parts[1] : undefined));
    return id && /^[\w-]+$/.test(id)
      ? { kind: "embed", url: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1` }
      : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const at = parts.findIndex((p) => /^\d+$/.test(p));
    if (at < 0) return null;
    // Unlisted Vimeo links carry a hash: vimeo.com/ID/HASH or ?h=HASH
    const hash = url.searchParams.get("h") ?? parts[at + 1];
    const h = hash && /^\w+$/.test(hash) ? `&h=${hash}` : "";
    return { kind: "embed", url: `https://player.vimeo.com/video/${parts[at]}?autoplay=1&title=0&byline=0&portrait=0${h}` };
  }
  return null;
}
