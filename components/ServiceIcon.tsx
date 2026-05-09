import type { Service } from "@/lib/services";

const paths: Record<Service["icon"], React.ReactNode> = {
  ambient: (
    <>
      <path d="M4 18c4-6 12-6 16 0" strokeLinecap="round" />
      <path d="M7 14c2.5-3.5 7.5-3.5 10 0" strokeLinecap="round" opacity="0.6" />
      <path d="M10 10c1-1.5 3-1.5 4 0" strokeLinecap="round" opacity="0.4" />
    </>
  ),
  starlight: (
    <>
      <circle cx="6" cy="7" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="18" cy="8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="9" cy="11" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="6" cy="15" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="19" cy="16" r="0.6" fill="currentColor" stroke="none" />
      <path d="M3 19c0-4 4-7 9-7s9 3 9 7" strokeLinecap="round" />
    </>
  ),
  carplay: (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M8 11h8M8 14h5" strokeLinecap="round" />
    </>
  ),
  ghost: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14" cy="10" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <circle cx="12" cy="13" r="3" />
      <path d="M8 7l1.5-2h5L16 7" strokeLinejoin="round" />
    </>
  ),
};

export default function ServiceIcon({
  icon,
  className = "",
}: {
  icon: Service["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden
    >
      {paths[icon]}
    </svg>
  );
}
