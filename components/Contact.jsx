import { profile, links, nav } from "@/data/content";

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 pt-20">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs text-mute">Connect with me</p>
          <a href={`mailto:${profile.email}`} className="mt-2 block break-all text-2xl font-semibold transition hover:text-lime sm:text-4xl">{profile.email}</a>
          <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60" aria-label="Footer">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-lime">{n}</a>)}
          </nav>
        </div>
        <div className="md:text-right">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Let&apos;s build something.</h2>
          <p className="mt-2 text-sm text-white/60">Open to opportunities and thoughtful collaborations.</p>
          <a href={`mailto:${profile.email}`} className="mt-5 inline-flex rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-lime">Get in touch ↗</a>
        </div>
      </div>

      <ul className="wrap mt-14 grid gap-px sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.label} className="border-t border-white/10">
            <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 text-sm transition hover:text-lime">{l.label} <span>↗</span></a>
          </li>
        ))}
      </ul>

      <p className="select-none text-center font-display text-[clamp(5rem,30vw,28rem)] font-black leading-[0.8] tracking-tighter">{profile.name.split(" ")[0]}</p>
      <p className="wrap pb-6 pt-4 text-[11px] text-mute">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
