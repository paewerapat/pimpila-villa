'use client'
// PlotsSection.tsx
import { useLang } from '@/lib/i18n'

const plotData = [
  { no: '1', area: '336', usable: '330',    badge: 'CORNER UNIT'  },
  { no: '2', area: '302', usable: '302',    badge: ''             },
  { no: '3', area: '404', usable: '366+10', badge: 'LARGEST PLOT' },
  { no: '4', area: '316', usable: '323',    badge: ''             },
]

export default function PlotsSection() {
  const { t } = useLang()
  const p = t.plots

  return (
    <section id="plots" className="bg-forest py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper/80 mb-3">{p.label}</p>
          <h2 className="font-display text-4xl text-cream font-light">{p.heading}</h2>
          <div className="divider-gold" />
          <p className="font-body text-sm text-cream/70">{p.subtitle}</p>
        </div>

        {/* Plots grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {plotData.map((plot, i) => (
            <div key={i} className={`plot-card bg-forest-light/30 p-8 reveal reveal-delay-${i + 1} relative`}>
              {plot.badge && (
                <span className="absolute top-0 left-0 right-0 text-center font-body text-[8px] tracking-widest uppercase bg-copper text-forest py-1 px-2">
                  {plot.badge}
                </span>
              )}
              <div className={plot.badge ? 'pt-4' : ''}>
                <p className="font-body text-[11px] tracking-widest uppercase text-copper/75 mb-2">{p.plotLabel}</p>
                <h3 className="font-display text-6xl text-copper font-light leading-none mb-4">{plot.no}</h3>
                <div className="space-y-2 font-body text-sm text-cream/80">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>{p.landArea}</span>
                    <span className="text-cream font-light">{plot.area} {p.sqm}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>{p.usableArea}</span>
                    <span className="text-cream font-light">{plot.usable} {p.sqm}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>{p.pool}</span>
                    <span className="text-copper font-light">8×4 m</span>
                  </div>
                </div>
                <div className="mt-6">
                  <a href="#register"
                     className="block text-center font-body text-[11px] tracking-widest uppercase border border-copper/50 text-copper py-2.5 hover:bg-copper hover:text-forest transition-all duration-300">
                    {p.inquire}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Specs strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-copper/20 reveal">
          {p.specs.map((s, i) => (
            <div key={i} className="bg-forest-light/20 p-6 text-center">
              <p className="font-display text-xl text-copper mb-1">{s.label}</p>
              <p className="font-body text-[11px] tracking-wider uppercase text-cream/60">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
