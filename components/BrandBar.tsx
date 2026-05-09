const brands = [
  "BMW",
  "Audi",
  "Mercedes",
  "Range Rover",
  "Nissan",
  "Volkswagen",
  "Porsche",
  "Tesla",
];

export default function BrandBar() {
  return (
    <section className="border-y border-white/5 bg-black/50 py-10">
      <div className="container-x">
        <p className="eyebrow text-center text-white/40">
          Trusted on premium marques
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b) => (
            <div
              key={b}
              className="text-center font-display text-sm font-light uppercase tracking-widest2 text-white/40 transition hover:text-white/80"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
