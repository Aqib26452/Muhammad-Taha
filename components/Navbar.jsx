"use client";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = nav.map((n) => n.toLowerCase());
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/70 backdrop-blur-md">
      <div className="wrap flex h-14 items-center justify-between">
        <a href="#home" className="font-display text-lg font-black tracking-tight">{profile.short}</a>

        <nav className="hidden gap-5 md:flex lg:gap-8" aria-label="Main">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}
               className={`relative py-1 text-[11px] font-semibold uppercase tracking-widest transition hover:text-lime ${active === n.toLowerCase() ? "text-white" : "text-white/60"}`}>
              {n}
              {active === n.toLowerCase() && <span className="absolute inset-x-0 -bottom-0.5 h-px bg-lime" />}
            </a>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden" aria-label="Toggle menu" aria-expanded={open}>
          <span className="block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
        </button>
      </div>

      {open && (
        <nav className="wrap flex flex-col gap-1 pb-5 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}
               className="border-b border-white/10 py-3 font-display text-2xl font-extrabold">{n}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
