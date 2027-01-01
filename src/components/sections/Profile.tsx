import { about } from "@/content/site";
import { resolvePhoto } from "@/lib/media";
import { ScrollStatement } from "../motion/ScrollStatement";
import { PillLink } from "../ui";

/** The personal statement, set as large as the titles with pieces of work inside the sentence. */
export async function Profile({ cta }: { cta?: { href: string; label: string } }) {
  const parts = await Promise.all(about.statement.map(async (p) => ("photo" in p ? { photo: await resolvePhoto(p.photo) } : p)));
  return (
    <div className="gutter pt-20 md:pt-32">
      <ScrollStatement parts={parts} className="text-[clamp(2.75rem,8.6vw,10.5rem)] leading-[1.02] font-semibold tracking-[-0.042em]" />
      {cta && (
        <div className="mt-14 md:mt-20">
          <PillLink href={cta.href}>{cta.label}</PillLink>
        </div>
      )}
    </div>
  );
}
