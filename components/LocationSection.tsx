'use client'
// LocationSection.tsx
import { useLang } from '@/lib/i18n'

export default function LocationSection() {
  const { t } = useLang()
  const l = t.location

  return (
    <section id="location" className="bg-cream-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper-dark mb-3">{l.label}</p>
          <h2 className="font-display text-4xl text-forest font-light">{l.heading}</h2>
          <div className="divider-gold" />
          <p className="font-body text-sm text-forest/70">
            {l.address}<br />
            {l.coords}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Map embed */}
          <div className="reveal aspect-[4/3] bg-forest/10 border border-copper/20 overflow-hidden relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.6!2d100.00!3d9.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzMnMzQuMSJOIDEwMMKwMDAnMDcuNyJF!5e0!3m2!1sen!2sth!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pimpila Villa Location"
            />
          </div>

          {/* Transport + Nearby */}
          <div className="reveal reveal-delay-1 space-y-8">

            {/* Transport */}
            <div>
              <h3 className="font-display text-2xl text-forest mb-4">{l.transport}</h3>
              <div className="space-y-3 font-body text-sm text-forest/80">
                <div className="flex items-start gap-3 p-4 border border-copper/25 bg-white shadow-sm">
                  <span className="text-base mt-0.5">✈️</span>
                  <div>
                    <strong className="text-forest font-semibold">{l.air}:</strong>{' '}
                    {l.airDesc}
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 border border-copper/25 bg-white shadow-sm">
                  <span className="text-base mt-0.5">🚗</span>
                  <div>
                    <strong className="text-forest font-semibold">{l.land}:</strong>{' '}
                    {l.landDesc}
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby */}
            <div>
              <h3 className="font-display text-2xl text-forest mb-4">{l.nearby}</h3>
              <div className="grid grid-cols-2 gap-3">
                {l.nearbyItems.map((n, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white border border-copper/20 shadow-sm hover:border-copper/50 transition-colors duration-200">
                    <span className="text-lg">{n.icon}</span>
                    <div>
                      <p className="font-body text-xs font-semibold text-forest">{n.label}</p>
                      <p className="font-body text-[11px] text-copper-dark font-medium">{n.dist}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
