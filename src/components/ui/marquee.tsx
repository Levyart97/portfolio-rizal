"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal ticker. It always moves; while the page scrolls it speeds up (and follows the scroll
 * direction), then eases back to its base speed. Slows down on hover.
 */
export function Marquee({
  children,
  className,
  seconds = 40,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds for one full loop at base speed. */
  seconds?: number;
  reverse?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!, tr = track.current!;
    let raf = 0, x = 0, boost = 0, hover = 1, hoverTarget = 1, last = performance.now(), lastY = window.scrollY;
    const dir = reverse ? -1 : 1;

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.max(-14, Math.min(14, boost + (y - lastY) * 0.05));
      lastY = y;
    };
    const enter = () => (hoverTarget = 0.25);
    const leave = () => (hoverTarget = 1);
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);

    // Only animate while on screen, to keep phones light.
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(el);

    const tick = (now: number) => {
      if (!onScreen) { raf = 0; return; }
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const w = (tr.firstElementChild as HTMLElement | null)?.offsetWidth || 1;
      boost *= Math.pow(0.05, dt);
      hover += (hoverTarget - hover) * Math.min(1, dt * 6);
      // px per second at base speed, then scroll boost on top (scrolling down pushes it along, up pulls it back).
      const v = (w / seconds) * (dir * hover + boost);
      x = (((x - v * dt) % w) + w) % w - w;
      tr.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [seconds, reverse]);

  return (
    <div
      ref={box}
      className={cn("relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1, 2].map((k) => (
          <div key={k} aria-hidden={k > 0} className="flex shrink-0 items-center gap-3 pr-3">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
