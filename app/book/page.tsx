import BookingForm from "@/components/BookingForm";

export const metadata = {
  title: "Book an install — AMBIENTZ MCR",
  description:
    "Book your install at our Manchester studio. Pick services, choose a date, pay a £50 deposit to lock the slot.",
};

export default function BookPage() {
  return (
    <section className="relative border-b border-white/5 bg-black py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <aside className="md:col-span-4">
          <p className="eyebrow">Booking</p>
          <h1 className="heading-display mt-4 font-light">
            Lock your slot.
          </h1>
          <p className="mt-6 max-w-md text-base text-white/60">
            Four quick steps. £50 secures your booking, fully refundable up to
            48 hours before drop-off. We&apos;ll confirm by WhatsApp within an
            hour.
          </p>

          <div className="mt-10 space-y-4 border-t border-white/5 pt-6">
            {[
              { k: "Studio location", v: "Manchester, UK" },
              { k: "Working hours", v: "Mon–Sat · 9am–7pm" },
              { k: "Courtesy car", v: "Available on multi-day jobs" },
              { k: "Finance", v: "From £25/month — Payment Assist" },
            ].map((m) => (
              <div key={m.k} className="flex items-baseline justify-between gap-4">
                <span className="text-[10px] uppercase tracking-widest2 text-white/40">
                  {m.k}
                </span>
                <span className="text-right text-sm text-white/80">{m.v}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="md:col-span-8">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
