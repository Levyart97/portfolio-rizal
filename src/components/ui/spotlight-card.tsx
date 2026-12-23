"use client";

import { useRef, type HTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/** Card with a soft glow that follows the cursor. */
export function SpotlightCard({ className, children, onMouseMove, ...props }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={move}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.05),0_22px_40px_-26px_rgba(40,35,25,.28)] transition-transform duration-300 hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(172,223,64,.20), transparent 60%)" }}
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </div>
  );
}
