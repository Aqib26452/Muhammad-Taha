import { profile, skills } from "@/data/content";

export default function About() {
  const loop = [...skills, ...skills];
  return (
    <section id="about" className="relative pt-24">
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: photo */}
          <figure className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-md">
            <img src={profile.photoAbout || profile.photo} alt={profile.name} className="w-full object-contain" />
            <figcaption className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-mute">
              {profile.name} / Mechanical Engineer
            </figcaption>
          </figure>

          {/* RIGHT: heading + info card */}
          <div>
            <h2 className="silver font-display text-[clamp(3rem,11vw,9rem)] font-black leading-none">Intro</h2>
            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm leading-relaxed text-white/80 sm:p-8 sm:text-base">
              {profile.intro.map((t, i) => <p key={i} className="mb-4">{t}</p>)}
              <p className="mb-4"><b className="text-white">Education:</b> {profile.education}</p>
              <p className="mb-6"><b className="text-white">Certifications:</b> {profile.certifications}</p>
              <a href="#contact" className="text-xs font-bold uppercase tracking-widest text-lime">Let&apos;s talk ↗</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 overflow-hidden border-y border-white/10 py-5" aria-label="Skills">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {loop.map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-semibold text-white/80">
              <i className="h-2.5 w-2.5 rounded-sm bg-lime" /> {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
