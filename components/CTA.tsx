import Link from "next/link";
import Starlight from "./Starlight";

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 -z-10 bg-black" />
      <div className="absolute inset-0 -z-10 bg-radial-violet opacity-60" />
      <Starlight density={120} className="-z-10 opacity-70" />

      <div className="container-x relative py-32 text-center md:py-40">
        <p className="eyebrow">Ready when you are</p>
        <h2 className="heading-display mx-auto mt-4 max-w-3xl font-light">
          Book a slot. Drop the car off. Drive away with something special.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-white/60">
          Most installs completed within 24 hours. Courtesy car available on
          multi-day jobs.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/book" className="btn-primary">
            Book your install
          </Link>
          <a href="https://wa.me/447000000000" className="btn-ghost">
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
