import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-14">
      {/* soft rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120vw] max-h-[900px] w-[120vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      <span className="absolute left-[18%] top-[28%] h-1.5 w-1.5 rounded-full bg-lime" />

      <div className="relative flex flex-1 items-center justify-center">
        {/* giant word (behind photo) */}
        <h1 className="silver relative z-10 select-none font-display text-[clamp(3.4rem,17.5vw,17rem)] font-black leading-none tracking-tight">
          PORTFOLIO
        </h1>

        {/* photo (in front of word) */}
        <img
          src={profile.photo}
          alt={profile.name}
          className="absolute bottom-0 left-1/2 z-20 h-[78%] max-h-[720px] -translate-x-1/2 object-contain object-bottom"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* bottom info row */}
      <div className="wrap relative z-40 grid items-end gap-6 pb-8 sm:grid-cols-3">
        <div>
          <p className="text-2xl font-bold sm:text-3xl">
            {profile.role.split(" ")[0]} <span className="font-serif font-normal italic text-white/80">{profile.role.split(" ")[1]}</span>
          </p>
          <p className="mt-1 text-xs text-mute">{profile.sub}</p>
          <p className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Available for collaborations
          </p>
        </div>

        <a href="#about" className="hidden justify-self-center text-[10px] font-semibold uppercase tracking-widest text-mute sm:block">Scroll to explore ↓</a>

        <div className="flex items-center gap-3 sm:justify-self-end">
          <a href="#contact" aria-label="Contact" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-lime hover:text-lime">↙</a>
          <a href="#contact" className="pill font-serif italic">Contact</a>
          <a href="#projects" className="ml-2 hidden text-[10px] font-semibold uppercase tracking-widest text-mute hover:text-lime md:block">Selected work ↗</a>
        </div>
      </div>
    </section>
  );
}
