export default function Showcase() {
  return (
    <section aria-label="Statement" className="relative overflow-hidden py-28 text-center sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[90vw] max-h-[700px] w-[90vw] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
      <span className="absolute left-[12%] top-[30%] h-3 w-3 rounded-full bg-lime" />
      <span className="absolute right-[16%] top-[22%] h-2 w-2 animate-float rounded-full bg-lime" />
      <span className="absolute -left-6 top-10 h-20 w-20 animate-float rounded-full bg-gradient-to-br from-white/50 to-white/5 sm:h-28 sm:w-28" />
      <span className="absolute -right-6 bottom-10 h-20 w-20 animate-float rounded-full bg-gradient-to-br from-white/40 to-white/5 sm:h-28 sm:w-28" />

      <p className="relative text-[10px] font-semibold uppercase tracking-widest text-mute">A clear direction</p>
      <h2 className="relative font-display text-[clamp(3rem,13vw,10rem)] font-black leading-[0.95]">IMAGINE.</h2>
      <h2 className="relative font-display text-[clamp(3rem,13vw,10rem)] font-black leading-[0.95] text-[#f4f1e6]">LAUNCH.</h2>
      <p className="relative mx-auto mt-6 max-w-sm px-5 text-sm text-white/70">Turn your next big idea into a product people can use.</p>
    </section>
  );
}
