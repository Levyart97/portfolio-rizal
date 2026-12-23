"use client";

import {
  Children, cloneElement, isValidElement, useEffect, useRef, useState,
  type CSSProperties, type ReactElement, type ReactNode,
} from "react";

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(threshold = 0.15, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, on] as const;
}

const EASE = "cubic-bezier(.2,.8,.2,1)";
const FROM: Record<string, string> = {
  up: "translate3d(0,40px,0) scale(.98)",
  down: "translate3d(0,-40px,0)",
  left: "translate3d(-56px,0,0) rotate(-1.5deg)",
  right: "translate3d(56px,0,0) rotate(1.5deg)",
  zoom: "scale(.88)",
  tilt: "perspective(900px) rotateX(18deg) translate3d(0,50px,0)",
};

/** Fades, slides and unblurs its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  duration = 900,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: keyof typeof FROM;
  duration?: number;
}) {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        transition: `opacity ${duration}ms ${EASE} ${delay}ms, transform ${duration}ms ${EASE} ${delay}ms, filter ${duration}ms ${EASE} ${delay}ms`,
        opacity: on ? 1 : 0,
        transform: on ? "none" : FROM[from],
        filter: on ? "blur(0)" : "blur(10px)",
        transformOrigin: "50% 100%",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Splits text into words that rise out of a mask one after another when scrolled into view.
 * Keeps inline elements (e.g. an italic <span>) and their classes.
 */
export function SplitWords({ children, className, delay = 0, step = 55 }: { children: ReactNode; className?: string; delay?: number; step?: number }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.3);
  let i = 0;
  const word = (w: string, key: string) => {
    const d = delay + i++ * step;
    return (
      <span key={key} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
        <span
          className="inline-block"
          style={{
            transition: `transform 1s ${EASE} ${d}ms, opacity 1s ${EASE} ${d}ms, filter 1s ${EASE} ${d}ms`,
            transform: on ? "none" : "translate3d(0,105%,0) rotate(4deg)",
            opacity: on ? 1 : 0,
            filter: on ? "blur(0)" : "blur(6px)",
          }}
        >
          {w}
        </span>
      </span>
    );
  };
  const split = (node: ReactNode, path: string): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part, j) => (/^\s+$/.test(part) || part === "" ? part : word(part, `${path}-${j}`)));
    }
    if (isValidElement(node)) {
      const el = node as ReactElement<{ children?: ReactNode }>;
      return cloneElement(el, { key: path }, split(el.props.children, path + "c"));
    }
    if (Array.isArray(node)) return Children.map(node, (c, j) => split(c, `${path}.${j}`));
    return node;
  };
  return (
    <span ref={ref} className={className}>
      {split(children, "w")}
    </span>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/<>";

/** Shows random characters that settle, left to right, into the real text when scrolled into view. */
export function Scramble({ text, className, duration = 900, delay = 0 }: { text: string; className?: string; duration?: number; delay?: number }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.5);
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / duration));
      const done = Math.floor(k * text.length);
      setOut(
        text
          .split("")
          .map((ch, idx) => (idx < done || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, text, duration, delay]);
  return (
    <span ref={ref} className={className} aria-label={text} style={{ opacity: on ? 1 : 0, transition: "opacity .3s" } as CSSProperties}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
