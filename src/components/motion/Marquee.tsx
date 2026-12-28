/** Endless strip. The content is rendered twice and shifted by half; the copy is hidden from assistive tech. */
export function Marquee({ children, time = 40, className = "" }: { children: React.ReactNode; time?: number; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee flex w-max min-w-[200%]" style={{ "--marquee-time": `${time}s` } as React.CSSProperties}>
        <div className="flex min-w-[50%] shrink-0 justify-around">{children}</div>
        <div className="flex min-w-[50%] shrink-0 justify-around" aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Oversized moving heading. */
export function MarqueeTitle({ text, as: Tag = "h2", time = 26 }: { text: string; as?: "h1" | "h2"; time?: number }) {
  const items = [0, 1].map((i) => (
    <span key={i} className="pr-[0.28em] whitespace-nowrap">
      {text}
    </span>
  ));
  return (
    <Tag className="type-giant">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="block">
        <Marquee time={time} className="pt-[0.08em] pb-[0.24em] -mb-[0.24em]">
          {items}
        </Marquee>
      </span>
    </Tag>
  );
}
