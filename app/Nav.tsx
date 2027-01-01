"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

export default function Nav() {
  const [active, setActive] = useState(navItems[0]?.href ?? "#overview");

  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((element): element is HTMLElement => Boolean(element));

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "";

      for (const section of sections) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) {
          current = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) current = sections[sections.length - 1]?.id ?? current;

      setActive(`#${current}`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label="Sections">
      {navItems.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          aria-current={active === href ? "location" : undefined}
          onClick={() => setActive(href)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
