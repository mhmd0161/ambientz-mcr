import Link from "next/link";
import Starlight from "./Starlight";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 -z-10 bg-black" />
      <div className="absolute inset-0 -z-10 bg-radial-violet" />
      <div className="absolute inset-0 -z-10 bg-radial-blue" />
      <Starlight density={180} className="-z-10 opacity-80" />

      {/* Subtle violet glow line at the top */}
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-neon-purple/60 to-transparent" />

      <div className="container-x relative pt-24 pb-32 md:pt-36 md:pb-44">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow animate-fade-in">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-neon-purple shadow-[0_0_10px_2px_rgba(168,85,247,0.7)]" />
            Manchester · Premium aftermarket installs
          </p>

          <h1 className="heading-display mt-6 animate-fade-up font-light text-white">
            Your car,{" "}
            <span className="bg-gradient-to-r from-white via-violet-200 to-neon-purple bg-clip-text text-transparent">
              transformed
            </span>{" "}
            after dark.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-white/70 md:text-lg">
            Ambient lighting, starlight roofs, wireless CarPlay retrofits,
            ghost immobilisers and 4K dash cameras — installed by hand in our
            Manchester studio. Finance available from £25/month.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/book" className="btn-primary">
              Book your install
            </Link>
            <Link href="/gallery" className="btn-ghost">
              See the work
            </Link>
          </div>

          {/* Stat strip */}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/5 pt-8">
            {[
              { v: "500+", l: "Cars upgraded" },
              { v: "5★", l: "Rated by clients" },
              { v: "12mo", l: "Workmanship guarantee" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-2xl font-light text-white md:text-3xl">
                  {s.v}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-widest2 text-white/40 md:text-xs">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
