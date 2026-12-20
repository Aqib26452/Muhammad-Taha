"use client";
import { useEffect, useState } from "react";
import { certificates } from "@/data/content";

const cats = ["All", ...new Set(certificates.map((c) => c.category))];

export default function Certificates() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const list = certificates.filter((c) => filter === "All" || c.category === filter);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <section id="certificates" className="py-20">
      <div className="wrap">
        <h2 className="silver mb-8 font-display text-[clamp(2.5rem,9vw,7rem)] font-black leading-none">Certificates</h2>

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
          {cats.map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${filter === c ? "border-lime bg-lime text-black" : "border-white/20 text-white/70 hover:border-lime hover:text-lime"}`}>
              {c}
            </button>
          ))}
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <li key={c.title + c.issuer} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              {c.image ? (
                <button onClick={() => setOpen(c)} aria-label={`View ${c.title}`} className="group relative aspect-[4/3] overflow-hidden bg-white/5">
                  <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold opacity-0 transition group-hover:opacity-100">View ⤢</span>
                </button>
              ) : (
                <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-white/10 to-white/[0.02]">
                  <span className="silver font-display text-5xl font-black">{c.badge}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold text-lime">{c.category}{c.date && ` · ${c.date}`}</p>
                <h3 className="mt-2 text-base font-bold leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-white/60">{c.issuer}</p>
                {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 text-xs font-bold text-lime hover:underline">Verify online ↗</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}
             className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4">
          <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/30 text-lg hover:border-lime hover:text-lime">✕</button>
          <img src={open.image} alt={open.title} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-full rounded-lg object-contain" />
        </div>
      )}
    </section>
  );
}
