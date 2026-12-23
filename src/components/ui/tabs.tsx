"use client";

import { useState, type ReactNode } from "react";
import { LiquidNavbar, NimbusIcons, type NimbusFx, type NimbusIconName } from "@/components/ui/liquid-glass-navbar";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  icon?: NimbusIconName;
  fx?: NimbusFx;
}

/** Last open tab, kept while browsing so "back" returns to it. A full page load starts at 0, like the static HTML. */
let lastActive = 0;

/** Tabs on a liquid-glass pill. On phones the pill shows icons only and the active label is shown above the panel. */
export function Tabs({ items, className }: { items: TabItem[]; className?: string }) {
  const [active, setActive] = useState(() => lastActive);
  const current = items[active] ?? items[0];

  return (
    <div className={className}>
      <div className="flex justify-center sm:justify-start">
        <LiquidNavbar
          ariaLabel="Skill groups"
          size="md"
          active={active}
          onChange={(i) => {
            lastActive = i;
            setActive(i);
          }}
          items={items.map((t) => ({ label: t.label, icon: t.icon && NimbusIcons[t.icon], fx: t.fx }))}
        />
      </div>
      <div key={current.id} role="region" aria-label={current.label} className="mt-6 animate-in fade-in slide-in-from-bottom-3 duration-500">
        <p className="mb-4 text-center text-[13px] font-medium uppercase tracking-[0.14em] text-muted sm:hidden">{current.label}</p>
        {current.content}
      </div>
    </div>
  );
}
