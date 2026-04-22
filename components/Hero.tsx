'use client'
// Hero.tsx
// Drop hero.jpg into public/images/ to replace the background
import Image from 'next/image'
import { useLang } from '@/lib/i18n'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0 bg-forest-dark">
        <Image
          src="/images/hero.jpg"
          alt="Pimpila Villa — Grand Creek Villa Koh Samui"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest/50 to-forest-dark/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pt-28 pb-20">

        {/* Left: Register badge */}
        <div className="flex flex-col items-start gap-6 animate-fade-up">
          <a href="#register"
             className="inline-flex flex-col items-center border border-copper/70 px-8 py-5 bg-forest-dark/60 backdrop-blur-sm hover:bg-copper/15 transition-all duration-300 group">
            <span className="font-body text-[10px] tracking-[0.4em] uppercase text-copper/90">{h.registerBadge}</span>
            <span className="font-display text-cream text-2xl font-light tracking-widest mt-1 group-hover:text-copper transition-colors duration-300">REGISTER</span>
            <span className="font-body text-[10px] tracking-[0.4em] uppercase text-copper/90 mt-1">{h.registerPrivilege}</span>
          </a>

          <div className="hidden lg:block w-px h-24 bg-copper/40 ml-14" />
        </div>

        {/* Right: Price & Title */}
        <div className="flex flex-col gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-copper/80">{h.startsFrom}</p>
          <div className="price-badge">18.9 <span className="text-4xl font-light">MB</span></div>
          <p className="font-body text-sm text-cream/80 tracking-wider">{h.priceLabel}</p>

          <div className="w-12 h-px bg-copper/60 my-2" />

          <h1 className="font-display text-5xl lg:text-6xl font-light leading-tight text-cream">
            PIMPILA<br />
            <span className="italic text-copper">Villa</span>
          </h1>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-cream/70">
            Grand Creek Villa · Koh Samui
          </p>
          <p className="font-display text-lg text-cream/85 italic mt-2 max-w-sm leading-relaxed">
            {h.tagline}
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#register"
               className="font-body text-[11px] tracking-widest uppercase bg-copper text-forest px-8 py-3 hover:bg-copper-light transition-colors duration-300 font-semibold">
              {h.ctaRegister}
            </a>
            <a href="#concept"
               className="font-body text-[11px] tracking-widest uppercase border border-cream/50 text-cream px-8 py-3 hover:border-copper hover:text-copper transition-all duration-300">
              {h.ctaView}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-copper/70">{h.scroll}</span>
        <div className="w-px h-10 bg-copper/50" />
      </div>
    </section>
  )
}
