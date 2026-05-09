import Link from "next/link";
import Starlight from "@/components/Starlight";

export const metadata = {
  title: "Booking confirmed — AMBIENTZ MCR",
};

export default function SuccessPage() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-black" />
      <div className="absolute inset-0 -z-10 bg-radial-violet" />
      <Starlight density={140} className="-z-10 opacity-80" />

      <div className="container-x relative py-32 text-center md:py-40">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-neon-purple bg-neon-purple/10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-neon-purple">
            <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <p className="eyebrow mt-8">Confirmed</p>
        <h1 className="heading-display mt-4 font-light">
          Your slot is locked in.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-white/60">
          We&apos;ve emailed your receipt. Expect a WhatsApp from us within the
          hour with your final quote and drop-off instructions.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <a href="https://www.instagram.com/ambientz.mcr/" className="btn-ghost" target="_blank" rel="noopener noreferrer">
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
