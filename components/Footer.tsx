import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-white/5 bg-black pt-20"
    >
      <div className="container-x grid gap-12 pb-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Manchester&apos;s premium aftermarket install studio. Ambient
            lighting, starlight roofs, CarPlay retrofits and security upgrades —
            installed by hand with a lifetime workmanship guarantee.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/ambientz.mcr/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !px-4 !py-2 !text-[10px]"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@ambientz.mcr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !px-4 !py-2 !text-[10px]"
            >
              TikTok
            </a>
            <a
              href="https://wa.me/447000000000"
              className="btn-ghost !px-4 !py-2 !text-[10px]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="/services#ambient" className="hover:text-white">Ambient Lighting</Link></li>
            <li><Link href="/services#starlight" className="hover:text-white">Starlight Roofs</Link></li>
            <li><Link href="/services#carplay" className="hover:text-white">CarPlay / Android Auto</Link></li>
            <li><Link href="/services#ghost" className="hover:text-white">Ghost Immobilisers</Link></li>
            <li><Link href="/services#cameras" className="hover:text-white">Dash & Reverse Cameras</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Studio</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>Manchester, UK</li>
            <li>Mon–Sat · 9am–7pm</li>
            <li>
              <a href="mailto:bookings@ambientzmcr.com" className="hover:text-white">
                bookings@ambientzmcr.com
              </a>
            </li>
            <li>
              <a href="tel:+447000000000" className="hover:text-white">
                +44 7000 000 000
              </a>
            </li>
          </ul>
          <p className="eyebrow mt-6 mb-3">Finance Partner</p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-purple shadow-[0_0_8px_2px_rgba(168,85,247,0.6)]" />
            Payment Assist
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Ambientz MCR. All rights reserved.</p>
          <p className="uppercase tracking-widest2">
            Built with care · Manchester · UK
          </p>
        </div>
      </div>
    </footer>
  );
}
