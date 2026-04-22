'use client'
// FloorPlanSection.tsx
import { useState } from 'react'
import Image from 'next/image'
import { useLang } from '@/lib/i18n'

const floorImages = [
  '/images/floorplan-ground.jpg',
  '/images/floorplan-second.jpg',
  '/images/floorplan-attic.jpg',
]

export default function FloorPlanSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const { t } = useLang()
  const fp = t.floorplan
  const floor = fp.floors[activeIdx]

  return (
    <section id="floorplan" className="bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14 reveal">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper-dark mb-3">{fp.label}</p>
          <h2 className="font-display text-4xl text-forest font-light">{fp.heading}</h2>
          <div className="divider-gold" />
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-0 mb-10 reveal">
          {fp.floors.map((f, i) => (
            <button key={i}
              onClick={() => setActiveIdx(i)}
              className={`font-body text-[11px] tracking-widest uppercase px-6 py-3 border transition-all duration-300
                ${activeIdx === i
                  ? 'bg-forest text-copper border-forest'
                  : 'bg-white text-forest/75 border-copper/30 hover:border-copper/60 hover:text-forest'}`}>
              {f.tab}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Floor plan image */}
          <div className="reveal border border-copper/20 overflow-hidden aspect-square bg-cream-dark flex items-center justify-center relative">
            <span className="font-display italic text-copper/35 text-xl absolute pointer-events-none">
              {floor.label} — Plan Image
            </span>
            <Image src={floorImages[activeIdx]} alt={floor.label} fill className="object-contain p-4" />
          </div>

          {/* Area list */}
          <div className="reveal reveal-delay-1">
            <h3 className="font-display text-2xl text-forest mb-2">{floor.label}</h3>
            <div className="w-10 h-px bg-copper mb-6" />
            <ul className="space-y-3">
              {floor.areas.map((a, i) => (
                <li key={i} className="flex items-start gap-3 font-body text-sm text-forest/80">
                  <span className="text-copper mt-0.5 shrink-0">◆</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
