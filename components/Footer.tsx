'use client'
// Footer.tsx
import { useLang } from '@/lib/i18n'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer

  return (
    <footer className="bg-forest-dark border-t border-copper/20 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-copper tracking-widest mb-1">PIMPILA</h3>
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-copper/50 mb-5">Grand Creek Villa · Koh Samui</p>
            <p className="font-display italic text-cream/70 text-base leading-relaxed">
              "Four Private Villas.<br />One Timeless Sanctuary."
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-[11px] tracking-widest uppercase text-copper mb-5">{f.contact}</h4>
            <div className="space-y-3 font-body text-sm text-cream/65">
              <p>📍 Mae Nam Soi 1, Mae Nam,<br />Koh Samui, Surat Thani</p>
              <p>📞 <a href="tel:+66XXXXXXXXX" className="hover:text-copper transition-colors duration-300">+66 XX-XXXX-XXXX</a></p>
              <p>✉️ <a href="mailto:info@pimpilavilla.com" className="hover:text-copper transition-colors duration-300">info@pimpilavilla.com</a></p>
              <p>🕐 {f.hours}</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body text-[11px] tracking-widest uppercase text-copper mb-5">{f.links}</h4>
            <ul className="space-y-2">
              {f.navLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="font-body text-sm text-cream/60 hover:text-copper transition-colors duration-300 tracking-wide">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-copper/15 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-cream/50">
            © {new Date().getFullYear()} PIMPILA VILLA — Grand Creek Villa. All rights reserved.
          </p>
          <p className="font-body text-xs text-cream/45 text-center md:text-right">
            {f.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}
