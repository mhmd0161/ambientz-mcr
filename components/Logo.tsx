export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-base font-light uppercase tracking-widest2 text-white ${className}`}
    >
      Ambientz <span className="text-white/40">MCR</span>
    </span>
  );
}
