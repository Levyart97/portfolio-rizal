"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LiquidNavbar, NimbusIcons, type NimbusFx } from "@/components/ui/liquid-glass-navbar";

export interface NavLink {
  id: string;
  label: string;
}

/** Icon and tap animation per section id. */
const ICONS: Record<string, { icon: ReactNode; fx: NimbusFx }> = {
  about: { icon: NimbusIcons.user, fx: "wave" },
  skills: { icon: NimbusIcons.code, fx: "spin" },
  experience: { icon: NimbusIcons.briefcase, fx: "glow" },
  projects: { icon: NimbusIcons.plane, fx: "plane" },
  credentials: { icon: NimbusIcons.layers, fx: "pop" },
  contact: { icon: NimbusIcons.mail, fx: "drop" },
};

const toItems = (links: NavLink[]) =>
  links.map((l) => ({ label: l.label, href: `#${l.id}`, ...(ICONS[l.id] ?? { icon: NimbusIcons.layers, fx: "pop" as const }) }));

/** The same liquid pill, for the hero's top bar (no item active until one is tapped). */
export function HeroMenu({ links }: { links: NavLink[] }) {
  return <LiquidNavbar ariaLabel="Main" size="md" defaultActive={-1} items={toItems(links)} />;
}

/**
 * Liquid-glass pill nav that slides in after the hero and follows the section in view.
 * Top of the screen on desktop; bottom (thumb reach, icons only) on phones.
 */
export function FloatingNav({ links }: { links: NavLink[] }) {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > (window.innerWidth >= 768 ? 700 : 260));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(links.findIndex((l) => l.id === e.target.id));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [links]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 z-50 flex justify-center px-3 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
        "bottom-[max(1rem,env(safe-area-inset-bottom))] md:bottom-auto md:top-5",
        visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-95 opacity-0 md:-translate-y-6",
      )}
    >
      <LiquidNavbar
        ariaLabel="Sections"
        size="lg"
        active={active}
        onChange={(i) => setActive(i)}
        items={toItems(links)}
      />
    </div>
  );
}
