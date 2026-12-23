import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, MapPin, Award, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { CountUp } from "@/components/ui/animated-counter";
import { Marquee } from "@/components/ui/marquee";
import { Reveal, Scramble, SplitWords } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tabs } from "@/components/ui/tabs";
import type { NimbusFx, NimbusIconName } from "@/components/ui/liquid-glass-navbar";

const GROUP_ICONS: Record<string, { icon: NimbusIconName; fx: NimbusFx }> = {
  infra: { icon: "server", fx: "glow" },
  itsm: { icon: "layers", fx: "pop" },
  security: { icon: "shield", fx: "glow" },
  ml: { icon: "brain", fx: "wave" },
  "ai-dev": { icon: "code", fx: "spin" },
  stack: { icon: "cloud", fx: "drop" },
};
import { Timeline } from "@/components/ui/timeline";import {
  certifications, education, experience, languages, marqueeSkills, profile, projects, skillGroups, stats,
} from "./data";
import { skillHref } from "./skill-guides";

const pill = "rounded-full bg-background px-3.5 py-1.5 text-[13px] font-medium text-foreground/80 shadow-[inset_0_0_0_1px_var(--line)]";

function Heading({ eyebrow, children, sub }: { eyebrow: string; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <Reveal from="left" duration={700}>
        <p className="mb-4 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
          <span className="h-0.5 w-7 rounded bg-[#d9d7d2]" />
          <Scramble text={eyebrow} />
        </p>
      </Reveal>
      <h2 className="font-serif text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[56px]">
        <SplitWords delay={120}>{children}</SplitWords>
      </h2>
      {sub && (
        <Reveal delay={450}>
          <p className="mt-5 text-[16.5px] leading-relaxed text-muted">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

const wrap = "mx-auto w-full max-w-[1120px] px-6";

/** Light stand-in hero for phones: the photo with a CSS-only orbit behind it (no WebGL, no JS loop). */
export function MobileHero() {
  const chips = ["Infra", "ITIL", "Cloud", "ML", "Web", "AI"];
  return (
    <header className="overflow-hidden px-6 pb-14 pt-12 md:hidden">
      <Reveal from="left" duration={700}>
        <p className="mb-5 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
          <span className="h-0.5 w-7 rounded bg-[#d9d7d2]" />
          <Scramble text={profile.location} />
        </p>
      </Reveal>
      <h1 className="font-serif text-[clamp(40px,12vw,56px)] font-medium leading-[0.98] tracking-[-0.05em]">
        <SplitWords delay={100}>
          Reliable systems, <span className="block italic font-normal">smarter software.</span>
        </SplitWords>
      </h1>

      <Reveal from="zoom" delay={250} duration={1100}>
        <div className="relative mx-auto mt-8 aspect-[4/3] w-full max-w-[420px]">
          {/* orbit ring + chips, behind the photo (each chip: x and y eased a quarter-turn apart = an ellipse) */}
          <div aria-hidden className="absolute inset-x-[2%] top-[22%] h-[42%]">
            <div className="absolute inset-x-[6%] inset-y-[18%] rounded-[50%] shadow-[inset_0_0_0_1px_rgba(30,30,30,.14)]" />
            {chips.map((c, i) => (
              <div
                key={c}
                className="absolute inset-0 animate-[mh-x_7s_ease-in-out_infinite_alternate]"
                style={{ animationDelay: `${-(i / chips.length) * 14}s` }}
              >
                <div
                  className="absolute inset-0 grid animate-[mh-y_7s_ease-in-out_infinite_alternate] place-items-center"
                  style={{ animationDelay: `${-(i / chips.length) * 14 - 3.5}s` }}
                >
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium shadow-[0_0_0_1px_rgba(0,0,0,.06),0_6px_14px_-8px_rgba(0,0,0,.3)]">{c}</span>
                </div>
              </div>
            ))}
          </div>
          <Image src="/me.webp" alt="" fill priority sizes="(max-width: 767px) 92vw, 1px" className="z-10 object-contain object-bottom" />
          <span className="absolute right-0 top-2 z-20 grid size-[74px] animate-[spin_18s_linear_infinite] place-items-center">
            <svg viewBox="0 0 90 90" className="absolute inset-0" aria-hidden>
              <defs><path id="mh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
              <text className="fill-[#232323] text-[8.6px] font-semibold tracking-[.2em]"><textPath href="#mh-circ" textLength="222">SMART WORKS • SMART STRATEGY —</textPath></text>
            </svg>
          </span>
        </div>
      </Reveal>

      <Reveal delay={400}>
        <p className="mt-6 text-[16px] leading-relaxed text-muted">
          {profile.name} — IT infrastructure &amp; operations specialist building ML and web apps with AI-assisted development.
        </p>
      </Reveal>
      <Reveal delay={520}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141414] px-6 text-[15px] font-medium text-white transition active:scale-95">
            View projects <ArrowUpRight className="size-4" />
          </a>
          <a href={profile.cv} download className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium shadow-[inset_0_0_0_1px_var(--line)] transition active:scale-95">
            <Download className="size-4" /> Download CV
          </a>
        </div>
      </Reveal>
    </header>
  );
}
export function About() {
  return (
    <section id="about" className={`${wrap} py-24`}>
      <Heading eyebrow="About">From keeping ATMs online to shipping AI-powered software.</Heading>
      <Reveal from="left">
        <p className="max-w-2xl text-[19px] leading-[1.6] text-foreground/75">{profile.summary}</p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={100 + i * 90} from="zoom">
            <SpotlightCard className="h-full p-4">
              <div className="font-serif text-[28px] font-medium sm:text-[34px] leading-none tracking-[-0.04em]">
                <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-[13px] leading-snug text-muted">{s.label}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className={wrap}>
        <Heading eyebrow="Skills" sub="Infrastructure and service management on one side, ML and modern web delivery on the other.">
          A toolbox that spans <span className="italic font-normal">racks to REST APIs.</span>
        </Heading>
      </div>
      <Reveal from="zoom">
        <Marquee seconds={55}>
          {marqueeSkills.map((s) => (
            // Out of the tab order: the ticker repeats its items, and every page is also linked in the tabs below.
            <Link key={s} href={skillHref(s)} prefetch={false} tabIndex={-1} className="whitespace-nowrap rounded-full bg-card px-5 py-2.5 text-[14.5px] font-medium tracking-tight shadow-[0_0_0_1px_rgba(0,0,0,.05)]">
              {s}
            </Link>
          ))}
        </Marquee>
        <Marquee seconds={65} reverse className="mt-3">
          {[...marqueeSkills].reverse().map((s) => (
            <Link key={s} href={skillHref(s)} prefetch={false} tabIndex={-1} className="whitespace-nowrap rounded-full bg-transparent px-5 py-2.5 text-[14.5px] font-medium tracking-tight text-foreground/60 shadow-[inset_0_0_0_1px_var(--line)]">
              {s}
            </Link>
          ))}
        </Marquee>
      </Reveal>
      <div className={`${wrap} mt-12`}>
        <Reveal>
          <Tabs
            items={skillGroups.map((g) => ({
              id: g.id,
              label: g.label,
              ...GROUP_ICONS[g.id],
              content: (
                <>
                <p className="mb-4 text-center text-[13.5px] text-[#6f6e6b] sm:text-left">Tap one to see what it is.</p>
                <ul className="flex flex-wrap gap-2.5">
                  {g.items.map((it, i) => (
                    <li
                      key={it}
                      style={{ animationDelay: `${i * 70}ms` }}
                      className="animate-in fade-in zoom-in-90 slide-in-from-bottom-3 fill-mode-both duration-500 rounded-2xl bg-card text-[14.5px] shadow-[0_0_0_1px_rgba(0,0,0,.05)] transition-transform hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(0,0,0,.08),0_10px_20px_-12px_rgba(0,0,0,.25)]"
                    >
                      <Link href={skillHref(it)} prefetch={false} className="flex items-center gap-1.5 rounded-2xl px-4 py-2.5 active:bg-[#f3f9e4]">
                        {it} <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
                </>
              ),
            }))}
          />
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={`${wrap} py-24`}>
      <Heading eyebrow="Experience" sub="From factory floors to bank networks to cloud deployments.">
        Keeping things running, <span className="italic font-normal">end to end.</span>
      </Heading>
      <Timeline items={experience} />
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className={`${wrap} py-24`}>
      <Heading eyebrow="Projects" sub="Built by translating operational know-how into precise prompts and system logic.">
        Selected <span className="italic font-normal">work.</span>
      </Heading>
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 140} from="tilt" duration={1000}>
            <SpotlightCard className="flex h-full flex-col p-7">
              <span className="w-fit rounded-full bg-[#f0efec] px-3 py-1 text-[12px] font-medium text-foreground/70">{p.kind}</span>
              <h3 className="mt-6 break-words text-[22px] font-medium leading-tight tracking-[-0.03em]">{p.name}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{p.blurb}</p>
              {p.metric && (
                <p className="mt-5 rounded-2xl bg-[#f3f9e4] px-4 py-3 text-[14px] font-medium text-[#4a6b0f]">{p.metric}</p>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className={pill}>{t}</span>
                ))}
              </div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-1.5 pt-8 text-[14px] font-medium underline-offset-4 hover:underline"
              >
                {p.cta} <ArrowUpRight className="size-4" />
              </a>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className={`${wrap} py-24`}>
      <Heading eyebrow="Credentials">Certified, and still <span className="italic font-normal">learning.</span></Heading>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Reveal from="left">
          <ul className="divide-y divide-line overflow-hidden rounded-3xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.05)]">
            {certifications.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-5 py-4 transition hover:bg-white sm:px-6"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#e2fc94] to-[#acdf40]">
                    <Award className="size-4 text-[#2c3d08]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] sm:truncate font-medium tracking-tight">{c.name}</span>
                    <span className="block text-[13px] text-muted">
                      {c.issuer}
                      {c.year && ` · ${c.year}`}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150} from="right">
          <div className="rounded-3xl bg-card p-6 shadow-[0_0_0_1px_rgba(0,0,0,.05)] sm:p-7">
            <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
              <GraduationCap className="size-4" /> Education
            </h3>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={e.name}>
                  <p className="text-[16px] font-medium tracking-tight">{e.name}</p>
                  <p className="text-[14px] text-muted">{e.school}</p>
                  <p className="text-[13px] text-muted">{e.period}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {languages.map((l) => (
                <span key={l} className={pill}>{l}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={`${wrap} pb-10 pt-24`}>
      <Reveal from="zoom" duration={1100}>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#141414] px-7 py-16 text-center text-white sm:px-16 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 w-[36rem] max-w-full rounded-full bg-[#acdf40]/20 blur-3xl" />
          <p className="relative text-[13px] font-medium uppercase tracking-[0.14em] text-white/55">{profile.availability}</p>
          <h2 className="relative mx-auto mt-5 max-w-3xl font-serif text-[44px] font-medium leading-[1] tracking-[-0.045em] sm:text-[72px]">
            <SplitWords delay={300} step={70}>
              Let&apos;s build something <span className="italic font-normal">reliable.</span>
            </SplitWords>
          </h2>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-medium text-[#141414] transition hover:bg-[#f1efea]"
            >
              <Mail className="size-4" /> {profile.email}
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-medium text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] transition hover:bg-white/10"
            >
              <Download className="size-4" /> Download CV
            </a>
          </div>
          <p className="relative mt-8 inline-flex items-center gap-2 text-[14px] text-white/55">
            <MapPin className="size-4" /> {profile.location}
          </p>
        </div>
      </Reveal>
      <footer className="flex flex-wrap items-center justify-between gap-3 py-10 text-[13px] text-muted">
        <span>© {profile.name}</span>
        <a href="#top" className="hover:text-foreground">Back to top ↑</a>
      </footer>
    </section>
  );
}
