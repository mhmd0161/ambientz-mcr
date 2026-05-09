import Link from "next/link";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Services — AMBIENTZ MCR",
  description:
    "Ambient lighting, starlight roofs, wireless CarPlay, ghost immobilisers and 4K dash cameras — installed by hand in Manchester.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-white/5 bg-black py-20 md:py-28">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow">Services</p>
            <h1 className="heading-display mt-4 font-light">
              Five disciplines.{" "}
              <span className="text-white/40">Zero compromises.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/60 md:text-lg">
              Every job is handled by our in-house technicians at our Manchester
              studio. Pick a service to see what&apos;s included, how long it
              takes and where pricing starts.
            </p>
          </div>
        </div>
      </section>

      <div className="container-x divide-y divide-white/5">
        {SERVICES.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="grid gap-12 py-20 md:grid-cols-12 md:py-28"
          >
            <div className="md:col-span-5">
              <div className="sticky top-24">
                <ServiceIcon
                  icon={s.icon}
                  className="h-12 w-12 text-neon-purple"
                />
                <p className="eyebrow mt-6">0{i + 1} · {s.duration}</p>
                <h2 className="heading-display mt-3 font-light">{s.name}</h2>
                <p className="mt-3 text-lg text-white/60">{s.tagline}</p>

                <div className="mt-8 flex items-baseline gap-3">
                  <span className="text-xs uppercase tracking-widest2 text-white/40">
                    From
                  </span>
                  <span className="font-display text-3xl font-light text-white">
                    £{s.fromPrice}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/book" className="btn-primary">
                    Book this service
                  </Link>
                  <a href="https://wa.me/447000000000" className="btn-ghost">
                    Ask a question
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-base leading-relaxed text-white/80 md:text-lg">
                {s.description}
              </p>

              <div className="mt-10">
                <p className="eyebrow">What&apos;s included</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/80"
                    >
                      <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-neon-purple shadow-[0_0_8px_2px_rgba(168,85,247,0.6)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  { l: "Lead time", v: s.duration },
                  { l: "Warranty", v: "12 months" },
                  { l: "Finance", v: "From £25/mo" },
                ].map((m) => (
                  <div
                    key={m.l}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="text-[10px] uppercase tracking-widest2 text-white/40">
                      {m.l}
                    </div>
                    <div className="mt-2 font-display text-lg font-light text-white">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <CTA />
    </>
  );
}
