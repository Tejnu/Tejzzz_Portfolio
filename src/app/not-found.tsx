import type { Metadata } from "next";
import { LetterTitle } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="gutter flex min-h-[80svh] flex-col justify-end gap-10 pb-16">
      <p className="type-heading">This page doesn’t exist.</p>
      <LetterTitle as="h1" text="404" />
      <div className="flex flex-wrap gap-3">
        <PillLink href="/">Home</PillLink>
        <PillLink href="/work">See works</PillLink>
      </div>
    </section>
  );
}
