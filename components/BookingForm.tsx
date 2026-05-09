"use client";

import { useMemo, useState } from "react";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";

const DEPOSIT_GBP = 50;

type Step = 1 | 2 | 3 | 4;

const carMakes = [
  "BMW",
  "Audi",
  "Mercedes-Benz",
  "Range Rover",
  "Porsche",
  "Tesla",
  "Volkswagen",
  "Nissan",
  "Other",
];

function nextSlots(count = 8): { iso: string; label: string }[] {
  const slots: { iso: string; label: string }[] = [];
  const start = new Date();
  start.setDate(start.getDate() + 1);
  let added = 0;
  let cursor = new Date(start);
  while (added < count) {
    const day = cursor.getDay();
    if (day !== 0) {
      // skip Sundays
      const iso = cursor.toISOString().slice(0, 10);
      const label = cursor.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      slots.push({ iso, label });
      added++;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return slots;
}

export default function BookingForm() {
  const [step, setStep] = useState<Step>(1);
  const [serviceIds, setServiceIds] = useState<string[]>([]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const slots = useMemo(() => nextSlots(8), []);
  const selectedServices = useMemo(
    () => SERVICES.filter((s) => serviceIds.includes(s.id)),
    [serviceIds],
  );
  const total = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.fromPrice, 0),
    [selectedServices],
  );

  function toggleService(id: string) {
    setServiceIds((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  }

  function canAdvance(): boolean {
    if (step === 1) return serviceIds.length > 0;
    if (step === 2) return Boolean(make && model && year);
    if (step === 3) return Boolean(date);
    if (step === 4) return Boolean(name && email && phone);
    return false;
  }

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          services: selectedServices.map((s) => ({
            id: s.id,
            name: s.name,
            fromPrice: s.fromPrice,
          })),
          vehicle: { make, model, year },
          date,
          customer: { name, email, phone },
          depositGbp: DEPOSIT_GBP,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Checkout failed");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
      {/* Progress */}
      <ol className="mb-10 flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-white/40">
        {["Service", "Vehicle", "Date", "Details"].map((label, i) => {
          const n = (i + 1) as Step;
          const active = step === n;
          const done = step > n;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={`grid h-6 w-6 place-items-center rounded-full border text-[10px] ${
                  active
                    ? "border-neon-purple bg-neon-purple text-black"
                    : done
                      ? "border-white/40 bg-white/10 text-white"
                      : "border-white/10 text-white/30"
                }`}
              >
                {i + 1}
              </span>
              <span className={active ? "text-white" : ""}>{label}</span>
              {i < 3 && <span className="h-px flex-1 bg-white/5" />}
            </li>
          );
        })}
      </ol>

      {/* Step 1: services */}
      {step === 1 && (
        <div>
          <p className="eyebrow">Step 1</p>
          <h2 className="mt-2 font-display text-2xl font-light">
            What are we installing?
          </h2>
          <p className="mt-2 text-sm text-white/60">
            Pick one or combine multiple — we&apos;ll build a single quote.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => {
              const selected = serviceIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggleService(s.id)}
                  className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-neon-purple bg-neon-purple/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/30"
                  }`}
                >
                  <ServiceIcon icon={s.icon} className="mt-1 h-7 w-7 text-white/80" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-display text-base font-light text-white">
                        {s.name}
                      </p>
                      <span className="text-xs text-white/50">
                        £{s.fromPrice}+
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/50">{s.tagline}</p>
                  </div>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                      selected
                        ? "border-neon-purple bg-neon-purple text-black"
                        : "border-white/20"
                    }`}
                    aria-hidden
                  >
                    {selected && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: vehicle */}
      {step === 2 && (
        <div>
          <p className="eyebrow">Step 2</p>
          <h2 className="mt-2 font-display text-2xl font-light">
            Tell us about the car.
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Field label="Make">
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="input"
              >
                <option value="">Select make</option>
                {carMakes.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </Field>
            <Field label="Model">
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. M4 Competition"
                className="input"
              />
            </Field>
            <Field label="Year">
              <input
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2022"
                inputMode="numeric"
                className="input"
              />
            </Field>
          </div>
        </div>
      )}

      {/* Step 3: date */}
      {step === 3 && (
        <div>
          <p className="eyebrow">Step 3</p>
          <h2 className="mt-2 font-display text-2xl font-light">
            Pick a drop-off date.
          </h2>
          <p className="mt-2 text-sm text-white/60">
            Slots fill up fast — we recommend booking 1–2 weeks ahead.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {slots.map((s) => {
              const active = date === s.iso;
              return (
                <button
                  key={s.iso}
                  type="button"
                  onClick={() => setDate(s.iso)}
                  className={`rounded-xl border p-4 text-center transition ${
                    active
                      ? "border-neon-purple bg-neon-purple/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/30"
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-widest2 text-white/40">
                    {s.label.split(" ")[0]}
                  </div>
                  <div className="mt-1 font-display text-base font-light text-white">
                    {s.label.split(" ").slice(1).join(" ")}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: details */}
      {step === 4 && (
        <div>
          <p className="eyebrow">Step 4</p>
          <h2 className="mt-2 font-display text-2xl font-light">
            Your details.
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="input"
              />
            </Field>
            <Field label="Phone">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07…"
                className="input"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Email">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="input"
                  type="email"
                />
              </Field>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="eyebrow">Booking summary</p>
            <dl className="mt-4 space-y-2 text-sm text-white/70">
              <Row k="Services" v={selectedServices.map((s) => s.name).join(", ") || "—"} />
              <Row k="Vehicle" v={`${year} ${make} ${model}`} />
              <Row k="Drop-off" v={date} />
              <Row k="Estimated total" v={`From £${total.toLocaleString()}`} />
            </dl>
            <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
              <span className="text-xs uppercase tracking-widest2 text-white/40">
                Deposit due now
              </span>
              <span className="font-display text-2xl font-light text-white">
                £{DEPOSIT_GBP}
              </span>
            </div>
            <p className="mt-3 text-xs text-white/40">
              Refundable up to 48h before your slot. Balance payable on collection.
            </p>
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
              {error}
            </p>
          )}
        </div>
      )}

      {/* Nav */}
      <div className="mt-10 flex items-center justify-between border-t border-white/5 pt-6">
        <button
          type="button"
          onClick={() => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))}
          disabled={step === 1}
          className="text-xs uppercase tracking-widest2 text-white/50 transition hover:text-white disabled:opacity-30"
        >
          ← Back
        </button>
        {step < 4 ? (
          <button
            type="button"
            disabled={!canAdvance()}
            onClick={() => setStep((s) => ((s + 1) as Step))}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            disabled={!canAdvance() || submitting}
            onClick={submit}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black"
          >
            {submitting ? "Redirecting…" : `Pay £${DEPOSIT_GBP} deposit`}
          </button>
        )}
      </div>

    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-widest2 text-white/40">
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-white/40">{k}</dt>
      <dd className="text-right text-white">{v}</dd>
    </div>
  );
}
