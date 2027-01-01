"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/data";

const WORDS = ["Moxit", "Shah"];

export default function Name() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduced.matches || !finePointer.matches) return;

    const letters = Array.from(heading.querySelectorAll<HTMLElement>("[data-letter]"));
    let frame = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const paint = () => {
      frame = 0;
      // Read all positions first, then write styles, to avoid layout thrashing.
      const proximity = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        const distance = Math.hypot(
          pointerX - (r.left + r.width / 2),
          pointerY - (r.top + r.height / 2),
        );
        return Math.max(0, 1 - distance / 260);
      });

      letters.forEach((letter, i) => {
        const near = proximity[i];
        letter.style.transform = `translate3d(0, ${(-near * 14).toFixed(1)}px, 0)`;
        letter.style.color = near > 0.45 ? "var(--accent)" : "";
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      schedule();
    };

    const onLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h1 className="hero__name" ref={ref} aria-label={site.name}>
      {WORDS.map((word) => (
        <span className="hero__word" key={word} aria-hidden="true">
          {[...word].map((letter, index) => (
            <i data-letter key={`${word}-${index}`}>
              {letter}
            </i>
          ))}
        </span>
      ))}
    </h1>
  );
}
