import { KbachPattern, KbachFlourish } from "@/components/ui/kbach-pattern";

// Bespoke hero for the Join Us page — same gradient/blob language as
// AboutHero, but with a Khmer kbach scrollwork watermark and flourish
// instead of a floating org logo, since the form card below overlaps the
// hero's bottom edge (a logo there would get sliced by the card).
export function JoinHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-blue/50 blur-3xl motion-safe:animate-blob" />
        <div className="absolute -right-16 top-10 h-80 w-80 rounded-full bg-brand-teal/30 blur-3xl motion-safe:animate-blob [animation-delay:-5s]" />
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-brand-gold/20 blur-3xl motion-safe:animate-blob [animation-delay:-9s]" />
        <KbachPattern className="text-white/[0.06]" id="kbach-join" />
        <KbachFlourish className="absolute -right-6 top-1/2 h-64 w-64 -translate-y-1/2 text-brand-gold/20 lg:h-80 lg:w-80" />
      </div>

      <div className="section relative pb-24 pt-16 sm:pt-20 lg:pb-28">
        <div className="max-w-2xl animate-slide-up [animation-duration:700ms]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-gold backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold motion-safe:animate-pulse" />
            {eyebrow}
          </span>
          <h1 className="mt-5 bg-[linear-gradient(90deg,#fff,#4ECDC4,#F4C430,#fff)] bg-[length:200%_auto] bg-clip-text text-4xl font-extrabold leading-tight text-transparent motion-safe:animate-shimmer sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{description}</p>
        </div>
      </div>
    </section>
  );
}
