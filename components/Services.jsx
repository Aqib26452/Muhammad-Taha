import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="wrap">
        <h2 className="mb-12 text-right font-display text-[clamp(2.5rem,9vw,7rem)] font-black leading-[0.95]">
          WHAT I<br /><span className="silver">CAN DO</span>
        </h2>
        <ul className="border-t border-white/15">
          {services.map((s, i) => (
            <li key={s} className="group flex items-center gap-4 border-b border-white/15 px-2 py-5 transition hover:bg-lime/10 sm:gap-10 sm:py-6">
              <span className="w-8 text-xs text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display text-base font-extrabold uppercase sm:text-xl">{s}</span>
              <span className="text-white/60 transition group-hover:rotate-0 group-hover:text-lime sm:-rotate-12">↘</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
