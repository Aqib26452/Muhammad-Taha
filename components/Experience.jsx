import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="wrap">
        <h2 className="silver mb-12 font-display text-[clamp(2.5rem,9vw,7rem)] font-black leading-none">Experience</h2>
        <ol>
          {experience.map((e) => (
            <li key={e.title} className="grid gap-2 border-t border-white/10 py-8 sm:grid-cols-[8rem_1fr] sm:gap-10">
              <span className="font-display text-xl font-extrabold text-white/70">{e.year}</span>
              <div>
                <h3 className="text-lg font-bold sm:text-xl">{e.title}</h3>
                <p className="mt-2 max-w-2xl text-sm text-white/60">{e.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.tags.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/60">{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
