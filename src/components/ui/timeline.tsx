"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export interface TimelineItem {
  role: string;
  company: string;
  place: string;
  period: string;
  points: string[];
  current?: boolean;
}

function Entry({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <Reveal delay={index * 120} from={index % 2 ? "right" : "left"} className="relative pl-8 sm:pl-12">
      <span
        className={cn(
          "absolute left-0 top-2 grid size-[15px] place-items-center rounded-full bg-background shadow-[0_0_0_1px_#cfcdc8] sm:left-[9px]",
          item.current && "shadow-[0_0_0_1px_#8fbf2a]",
        )}
      >
        <span className={cn("size-[7px] rounded-full", item.current ? "animate-pulse bg-[#acdf40]" : "bg-[#b9b7b2]")} />
      </span>
      <div className="rounded-3xl bg-card p-6 shadow-[0_0_0_1px_rgba(0,0,0,.05),0_22px_40px_-28px_rgba(40,35,25,.28)] transition duration-500 hover:-translate-y-1 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[19px] font-medium tracking-[-0.025em]">{item.role}</h3>
          <span className="text-[13px] text-muted">{item.period}</span>
        </div>
        <p className="mt-1 text-[14px] text-muted">
          {item.company} · {item.place}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {item.points.map((p, i) => (
            <li key={p}>
              <Reveal delay={index * 120 + 250 + i * 110} from="up">
                <span className="inline-flex items-center gap-2 rounded-2xl bg-background px-3.5 py-2 text-[14px] text-foreground/80 shadow-[inset_0_0_0_1px_var(--line)]">
                  <span className={cn("size-1.5 shrink-0 rounded-full", item.current ? "bg-[#8fbf2a]" : "bg-foreground/30")} />
                  {p}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative space-y-6">
      <span aria-hidden className="absolute bottom-2 left-[7px] top-3 w-px bg-[#dcdad5] sm:left-[16px]" />
      {items.map((it, i) => (
        <Entry key={it.role + it.period} item={it} index={i} />
      ))}
    </div>
  );
}
