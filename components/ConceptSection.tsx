'use client'
// ConceptSection.tsx
import Image from 'next/image'
import { useLang } from '@/lib/i18n'

const featureIcons = ['🌿', '🏗️', '✦']

export default function ConceptSection() {
  const { t } = useLang()
  const c = t.concept

  return (
    <section id="concept" className="bg-forest py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper/80 mb-3">{c.label}</p>
          <h2 className="font-display text-4xl lg:text-5xl text-cream font-light">
            {c.heading}
          </h2>
          <div className="divider-gold" />
          <p className="font-display italic text-cream/75 text-lg max-w-2xl mx-auto leading-relaxed">
            {c.quote}
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {c.features.map((f, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} border border-copper/25 p-8 hover:border-copper/60 hover:bg-forest-light/30 transition-all duration-500 group`}>
              <div className="text-3xl mb-5">{featureIcons[i]}</div>
              <h3 className="font-display text-xl text-copper tracking-wide mb-1">{f.title}</h3>
              <p className="font-body text-[11px] tracking-widest uppercase text-cream/55 mb-4">{f.subtitle}</p>
              <p className="font-body text-sm text-cream/80 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Full-width story block */}
        <div className="grid lg:grid-cols-2 gap-12 items-center border-t border-copper/20 pt-16">
          <div className="reveal">
            <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper/80 mb-4">{c.storyLabel}</p>
            <h3 className="font-display text-3xl text-cream font-light leading-relaxed mb-6">
              {c.storyHeading}<br />
              <span className="italic text-copper">{c.storySubheading}</span>
            </h3>
            <p className="font-body text-sm text-cream/80 leading-relaxed mb-4">{c.storyP1}</p>
            <p className="font-body text-sm text-cream/80 leading-relaxed">{c.storyP2}</p>
            <div className="mt-8 w-12 h-px bg-copper/60" />
          </div>

          {/* Aerial view image */}
          <div className="reveal reveal-delay-2 relative aspect-[4/3] bg-forest-light overflow-hidden gallery-item">
            <div className="img-placeholder absolute inset-0 bg-gradient-to-br from-forest-light to-forest-dark flex items-center justify-center">
              <span className="font-display italic text-copper/30 text-2xl">Aerial View Image</span>
            </div>
            <Image src="/images/aerial.jpg" alt="Aerial view of Pimpila Villa" fill className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-forest/80 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
