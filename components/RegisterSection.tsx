'use client'
// RegisterSection.tsx
import { useLang } from '@/lib/i18n'

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScczV4cGHDvByjSyt9kKZcgMmcDxs8gUMLrCIsGNMAnUJ49tA/viewform?embedded=true'

export default function RegisterSection() {
  const { t } = useLang()
  const r = t.register

  return (
    <section id="register" className="bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper-dark mb-3">{r.label}</p>
          <h2 className="font-display text-4xl text-forest font-light">{r.heading}</h2>
          <div className="divider-gold" />
          <p className="font-body text-sm text-forest/75 max-w-md mx-auto leading-relaxed">
            {r.desc}
          </p>
        </div>

        {/* Google Form iframe */}
        <div className="reveal reveal-delay-1 border border-copper/20 bg-white shadow-xl overflow-hidden">
          <iframe
            src={GOOGLE_FORM_URL}
            width="100%"
            height="960"
            style={{ border: 0, display: 'block' }}
            title="ลงทะเบียนรับสิทธิพิเศษ PIMPILA VILLA"
          >
            กำลังโหลด...
          </iframe>
        </div>

        <p className="text-center font-body text-xs text-forest/55 mt-4">
          {r.privacy}
        </p>
      </div>
    </section>
  )
}
