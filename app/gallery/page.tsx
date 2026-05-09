import CTA from "@/components/CTA";

export const metadata = {
  title: "Gallery — AMBIENTZ MCR",
  description:
    "Recent installs from our Manchester studio: ambient lighting, starlight roofs, CarPlay retrofits and more.",
};

interface GalleryItem {
  category: string;
  car: string;
  gradient: string;
  span?: "wide" | "tall";
}

const items: GalleryItem[] = [
  { category: "Ambient", car: "BMW M6 Gran Coupé", gradient: "from-violet-900 via-purple-700 to-fuchsia-500", span: "wide" },
  { category: "Starlight", car: "Range Rover Autobiography", gradient: "from-slate-900 via-indigo-900 to-blue-700", span: "tall" },
  { category: "CarPlay", car: "Audi RS3 Sportback", gradient: "from-zinc-900 via-zinc-800 to-violet-700" },
  { category: "Ghost", car: "Mercedes G63 AMG", gradient: "from-black via-zinc-900 to-zinc-700" },
  { category: "Dash Cam", car: "Tesla Model 3 Performance", gradient: "from-rose-900 via-rose-700 to-amber-500" },
  { category: "Ambient", car: "Porsche Cayenne", gradient: "from-amber-900 via-orange-700 to-rose-500" },
  { category: "Reverse Cam", car: "Nissan GTR R35", gradient: "from-emerald-900 via-teal-800 to-cyan-600", span: "wide" },
  { category: "Starlight", car: "Bentley Continental", gradient: "from-violet-950 via-purple-800 to-pink-600" },
  { category: "Ambient", car: "Audi Q7", gradient: "from-blue-950 via-indigo-800 to-violet-600" },
  { category: "CarPlay", car: "VW Golf R", gradient: "from-zinc-950 via-zinc-800 to-zinc-600" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-white/5 bg-black py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Gallery</p>
              <h1 className="heading-display mt-4 font-light">
                500+ installs.{" "}
                <span className="text-white/40">A small selection.</span>
              </h1>
              <p className="mt-6 text-base text-white/60 md:text-lg">
                Real cars, real installs, real owners. Tap any tile for the full
                story behind the build.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "Ambient", "Starlight", "CarPlay", "Cameras"].map((f, i) => (
                <button
                  key={f}
                  className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-widest2 transition ${
                    i === 0
                      ? "border-white bg-white text-black"
                      : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="grid auto-rows-[260px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {items.map((it, i) => (
              <button
                key={i}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 text-left transition hover:border-white/30 ${
                  it.span === "wide" ? "md:col-span-2" : ""
                } ${it.span === "tall" ? "md:row-span-2" : ""}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${it.gradient} opacity-80 transition group-hover:scale-105 group-hover:opacity-100`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                {/* Decorative starlight pinpoints */}
                <div className="pointer-events-none absolute inset-0">
                  {[...Array(28)].map((_, j) => (
                    <span
                      key={j}
                      className="absolute h-0.5 w-0.5 rounded-full bg-white"
                      style={{
                        top: `${(j * 41 + i * 7) % 100}%`,
                        left: `${(j * 67 + i * 13) % 100}%`,
                        opacity: ((j * 19 + i * 11) % 70) / 100 + 0.2,
                      }}
                    />
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-widest2 text-white/60">
                    {it.category}
                  </p>
                  <p className="mt-1 font-display text-base font-light text-white">
                    {it.car}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-10 text-center text-xs uppercase tracking-widest2 text-white/40">
            Demo gallery · replace tiles with real install photography
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
