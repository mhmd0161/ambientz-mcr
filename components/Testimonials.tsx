const reviews = [
  {
    quote:
      "Got the full ambient + starlight roof package on my M4. Looks like it rolled off the BMW factory floor — you cannot tell anything was added. Worth every penny.",
    name: "Yusuf A.",
    car: "BMW M4 Competition",
  },
  {
    quote:
      "Wireless CarPlay retrofit on my 2018 RS3. Took two hours, OEM screen, no wires hanging anywhere. The lads know their stuff.",
    name: "Daniel R.",
    car: "Audi RS3",
  },
  {
    quote:
      "Ghost immobiliser + dash cam combo. Insurance dropped £400 a year. Slept easier the night I picked the car back up.",
    name: "Hamza S.",
    car: "Range Rover Sport",
  },
];

export default function Testimonials() {
  return (
    <section className="relative border-t border-white/5 bg-black py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What clients say</p>
          <h2 className="heading-display mt-4 font-light">
            500+ cars later.
          </h2>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="surface-card flex flex-col"
            >
              <div className="flex gap-0.5 text-neon-purple">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.9 6.9L22 10l-5.5 4.7L18.2 22 12 18.3 5.8 22l1.7-7.3L2 10l7.1-1.1L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-6 grow text-sm leading-relaxed text-white/80">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-white/5 pt-4">
                <div className="text-sm text-white">{r.name}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest2 text-white/40">
                  {r.car}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
