import Link from "next/link";

export default function FinanceBanner() {
  return (
    <section id="finance" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/50 via-black to-black p-10 md:p-16">
          {/* glow */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-neon-purple/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-neon-blue/20 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="eyebrow">Finance available</p>
              <h2 className="heading-display mt-4 font-light">
                Spread the cost from{" "}
                <span className="text-neon-purple">£25/month</span>.
              </h2>
              <p className="mt-5 max-w-md text-base text-white/70">
                Soft credit check, instant decision, 0% APR options on selected
                packages. Powered by Payment Assist — the UK&apos;s most-trusted
                automotive finance partner.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book" className="btn-primary">
                  Get a quote
                </Link>
                <a href="#contact" className="btn-ghost">
                  Talk to us
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "0%", l: "APR available" },
                { v: "12mo", l: "Standard term" },
                { v: "60s", l: "Decision time" },
                { v: "£0", l: "Deposit option" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
                >
                  <div className="font-display text-3xl font-light text-white">
                    {s.v}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-widest2 text-white/40">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
