import Link from "next/link";

// Placeholder visual tiles using gradients — easy to swap for real install photos later
const tiles = [
  { gradient: "from-purple-900 via-violet-700 to-fuchsia-500", label: "Ambient · BMW M6" },
  { gradient: "from-slate-900 via-indigo-900 to-blue-700", label: "Starlight · Range Rover" },
  { gradient: "from-black via-zinc-900 to-violet-800", label: "Wireless CarPlay · Audi RS3" },
  { gradient: "from-rose-900 via-rose-700 to-amber-500", label: "Dash Cam · Mercedes C63" },
  { gradient: "from-emerald-900 via-teal-800 to-cyan-600", label: "Reverse Cam · Nissan GTR" },
  { gradient: "from-violet-950 via-purple-800 to-pink-600", label: "Ambient · Tesla Model 3" },
];

export default function GalleryPreview() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Recent work</p>
            <h2 className="heading-display mt-4 font-light">
              Built to be photographed.
            </h2>
          </div>
          <Link href="/gallery" className="btn-ghost">
            View full gallery
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {tiles.map((t, i) => (
            <div
              key={i}
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 ${
                i === 0 ? "md:col-span-2 md:row-span-2 md:aspect-[4/5]" : ""
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${t.gradient} opacity-80 transition group-hover:scale-105 group-hover:opacity-100`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              {/* fake starlight pinpoints to evoke the brand */}
              <div className="pointer-events-none absolute inset-0">
                {[...Array(20)].map((_, j) => (
                  <span
                    key={j}
                    className="absolute h-0.5 w-0.5 rounded-full bg-white"
                    style={{
                      top: `${(j * 37) % 100}%`,
                      left: `${(j * 53) % 100}%`,
                      opacity: ((j * 17) % 70) / 100 + 0.2,
                    }}
                  />
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs uppercase tracking-widest2 text-white/90">
                  {t.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
