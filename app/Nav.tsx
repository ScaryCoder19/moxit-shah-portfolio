"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/data";

export default function Nav() {
  const pathname = usePathname();
  const [active, setActive] = useState("/#overview");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .map(({ href }) => document.getElementById(href.split("#")[1] ?? ""))
      .filter((element): element is HTMLElement => Boolean(element));

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "overview";

      for (const section of sections) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) {
          current = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) current = sections[sections.length - 1]?.id ?? current;

      setActive(`/#${current}`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const currentHref = pathname === "/work/olist" ? "/#work" : active;

  return (
    <nav aria-label="Sections">
      {navItems.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={currentHref === href ? "location" : undefined}
          onClick={() => setActive(href)}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
