import Link from "next/link";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";

export default function ServicesGrid() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="heading-display mt-4 font-light">
            Five services. One studio.
          </h2>
          <p className="mt-5 text-base text-white/60 md:text-lg">
            Every install handled in-house by our Manchester technicians. No
            sub-contractors, no shortcuts, no compromises.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Link
              key={s.id}
              href={`/services#${s.id}`}
              className={`surface-card group relative flex flex-col overflow-hidden ${
                i === 0 ? "lg:row-span-2 lg:min-h-[520px]" : ""
              }`}
            >
              {/* Glow accent */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-neon-purple/20 opacity-0 blur-3xl transition group-hover:opacity-100" />

              <div className="flex items-start justify-between">
                <ServiceIcon
                  icon={s.icon}
                  className="h-9 w-9 text-white/80 transition group-hover:text-neon-purple"
                />
                <span className="text-[10px] uppercase tracking-widest2 text-white/30">
                  From £{s.fromPrice}
                </span>
              </div>

              <h3 className="mt-8 font-display text-xl font-light text-white">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-white/50">{s.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {s.description}
              </p>

              <div className="mt-auto pt-8">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-white/60 transition group-hover:text-white">
                  Learn more
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
