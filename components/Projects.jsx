import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="relative py-20">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-lime/[0.05] blur-[120px]" />

      <div className="wrap relative">
        <div className="mb-14 flex flex-col gap-4 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="silver font-display text-[clamp(2.5rem,9vw,7rem)] font-black leading-none">Projects</h2>
          <p className="max-w-xs text-sm text-white/60">A selection of designs and builds I&apos;ve worked on.</p>
        </div>

        <div className="space-y-10 sm:space-y-14">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group relative grid items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-4 transition duration-300 hover:border-lime/40 hover:bg-white/[0.05] hover:shadow-[0_0_60px_-20px_rgba(212,255,0,0.35)] sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:p-8"
            >
              <div className={`relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-ink ${i % 2 ? "lg:order-2" : ""}`}>
                {p.image ? (
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="relative grid h-full w-full place-items-center bg-gradient-to-br from-white/10 via-white/[0.03] to-transparent">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,255,0,0.18),transparent_55%)]" />
                    <span className="relative text-7xl opacity-60 transition duration-500 group-hover:rotate-90 sm:text-8xl">⚙</span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold tracking-widest text-lime backdrop-blur">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative px-1 pb-2 lg:px-0 lg:pb-0">
                <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-0 select-none font-display text-7xl font-black text-transparent sm:text-8xl" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="inline-block rounded-full border border-lime/40 bg-lime/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-lime">{p.tag}</span>
                <h3 className="mt-4 font-display text-[clamp(1.8rem,4vw,3.2rem)] font-black leading-[1.02]">{p.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{p.desc}</p>
                {p.tech?.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-white/70">{t}</li>)}
                  </ul>
                )}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href={p.link} target="_blank" rel="noreferrer" className="btn-lime">{p.cta} ↗</a>
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="pill">Source ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
