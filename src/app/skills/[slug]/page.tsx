import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Lightbulb } from "lucide-react";
import { profile, skillGroups } from "@/components/portfolio/data";
import { allGuides, guideForLabel, skillHref } from "@/components/portfolio/skill-guides";
import { Reveal } from "@/components/ui/reveal";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => allGuides.find((g) => g.slug === slug);

export function generateStaticParams() {
  return allGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = find((await params).slug);
  if (!guide) return {};
  return { title: `What is ${guide.name}? — ${profile.name}`, description: guide.tagline };
}

export default async function SkillPage({ params }: Props) {
  const guide = find((await params).slug);
  if (!guide) notFound();
  const group = skillGroups.find((g) => g.items.some((it) => guideForLabel(it) === guide));
  const siblings = group?.items.filter((it) => guideForLabel(it) !== guide) ?? [];
  const h2 = "text-[22px] font-medium tracking-[-0.03em]";

  return (
    <main className="mx-auto w-full max-w-[820px] px-6 pb-20 pt-6">
      <Link
        href="/#skills"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-card px-5 text-[14px] font-medium shadow-[0_0_0_1px_rgba(0,0,0,.07)] transition hover:bg-white active:scale-95"
      >
        <ArrowLeft className="size-4" /> All skills
      </Link>

      <header className="mt-10">
        {group && <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#6f6e6b]">{group.label}</p>}
        <h1 className="mt-3 break-words font-serif text-[clamp(40px,11vw,68px)] font-medium leading-[1.02] tracking-[-0.045em]">
          {guide.name}
        </h1>
        <p className="mt-4 text-[19px] leading-snug text-[#6f6e6b]">{guide.tagline}</p>
      </header>

      {guide.video && (
        <video
          controls
          playsInline
          preload="metadata"
          poster={`/videos/${guide.video}.webp`}
          src={`/videos/${guide.video}.mp4`}
          width={1080}
          height={1920}
          aria-label={`Video: What is ${guide.name}?`}
          className="mx-auto mt-8 aspect-[9/16] h-auto w-full max-w-[400px] rounded-3xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.07)]"
        />
      )}

      <Image
        src={`/skills/${guide.slug}.webp`}
        alt={`Illustration of ${guide.name}`}
        width={1200}
        height={800}
        priority
        className="mt-8 h-auto w-full rounded-3xl shadow-[0_0_0_1px_rgba(0,0,0,.05)]"
      />

      <section className="mt-10">
        <h2 className={h2}>What is it?</h2>
        <p className="mt-3 text-[17px] leading-[1.65] text-foreground/80">{guide.what}</p>
        <p className="mt-6 flex gap-3.5 rounded-3xl bg-[#f3f9e4] p-5 text-[16.5px] leading-relaxed text-[#3d580c]">
          <Lightbulb className="mt-1 size-5 shrink-0" aria-hidden />
          <span>{guide.analogy}</span>
        </p>
      </section>

      <Reveal>
        <section className="mt-12">
          <h2 className={h2}>What is it for?</h2>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.05)]">
            {guide.uses.map((u) => (
              <li key={u} className="flex items-center gap-4 px-5 py-4 text-[16px]">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#e2fc94] to-[#acdf40]">
                  <Check className="size-4 text-[#2c3d08]" aria-hidden />
                </span>
                {u}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <h2 className={h2}>For example</h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-foreground/80">{guide.example}</p>
        </section>
      </Reveal>

      {group && (
        <nav aria-label={`More in ${group.label}`} className="mt-14 border-t border-line pt-8">
          <h2 className={h2}>More in {group.label}</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {siblings.map((it) => (
              <li key={it}>
                <Link
                  href={skillHref(it)}
                  prefetch={false}
                  className="block rounded-2xl bg-card px-4 py-2.5 text-[14.5px] shadow-[0_0_0_1px_rgba(0,0,0,.07)] transition hover:bg-white active:scale-95"
                >
                  {it}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
}
