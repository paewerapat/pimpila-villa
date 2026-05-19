'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '@/lib/i18n'

const galleries = [
  { labelKey: 'Exterior',      images: ['exterior-1.jpg', 'exterior-2.jpg', 'exterior-3.jpg', '/gallery/exterior/cta-banner-1.jpg', '/gallery/exterior/cta-banner-2.jpg'] },
  { labelKey: 'Interior',      images: ['interior-1.jpg', 'interior-2.jpg', 'interior-3.jpg', '/gallery/interior/cta-banner-1.jpg', '/gallery/interior/cta-banner-2.jpg'] },
  { labelKey: 'Master Suite',  images: ['master-1.jpg',   'master-2.jpg']                     },
  { labelKey: 'Pool & Garden', images: ['pool-1.jpg',     'pool-2.jpg']                       },
]

const allImages = galleries.flatMap(g => g.images.map(img => ({ src: `/images/${img}`, label: g.labelKey })))

const palettes = [
  'from-stone-800 to-stone-900',
  'from-amber-900 to-stone-900',
  'from-neutral-700 to-stone-900',
  'from-teal-900 to-stone-900',
]

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const { t } = useLang()
  const g = t.gallery

  const close = useCallback(() => setLightbox(null), [])
  const prev  = useCallback(() => setLightbox(i => i !== null ? (i - 1 + allImages.length) % allImages.length : null), [])
  const next  = useCallback(() => setLightbox(i => i !== null ? (i + 1) % allImages.length : null), [])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     close()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, close, prev, next])

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const getIndex = (gi: number, ii: number) => {
    let idx = 0
    for (let k = 0; k < gi; k++) idx += galleries[k].images.length
    return idx + ii
  }

  return (
    <>
      <section id="gallery" className="bg-charcoal py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14 reveal">
            <p className="font-body text-[11px] tracking-[0.45em] uppercase text-copper/80 mb-3">{g.label}</p>
            <h2 className="font-display text-4xl text-cream font-light">{g.heading}</h2>
            <div className="divider-gold" />
          </div>

          <div className="space-y-16">
            {galleries.map((gal, gi) => (
              <div key={gi} className="reveal">
                <h3 className="font-display text-xl text-copper mb-6 tracking-wide">{gal.labelKey}</h3>
                <div className={`grid gap-3 ${gal.images.length === 5 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {gal.images.map((img, ii) => (
                    <div key={ii}
                         className={`gallery-item relative cursor-pointer group ${ii === 0 && gal.images.length === 5 ? 'row-span-2 col-span-1' : ''}`}
                         onClick={() => setLightbox(getIndex(gi, ii))}>
                      <div
                        className={`img-placeholder relative w-full bg-gradient-to-br ${palettes[gi]} flex items-center justify-center text-cream/35 font-display italic text-sm overflow-hidden`}
                        style={{ aspectRatio: ii === 0 && gal.images.length === 5 ? '4/5' : '16/10' }}
                      >
                        <span className="relative z-10">{img.replace('.jpg', '').replace('-', ' ')}</span>
                        <Image
                          src={`/images/${img}`}
                          alt={`${gal.labelKey} ${ii + 1}`}
                          fill
                          className="object-cover z-20"
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 z-30 bg-forest-dark/0 group-hover:bg-forest-dark/40 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-copper/70 px-5 py-2.5">
                            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-copper">{g.viewLarge}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          <button
            className="absolute top-5 right-5 z-10 text-cream/70 hover:text-copper transition-colors duration-200 p-2"
            onClick={close}
            aria-label="Close"
          >
            <X size={28} />
          </button>

          <div className="absolute top-5 left-1/2 -translate-x-1/2 font-body text-[11px] tracking-widest text-cream/50 uppercase">
            {lightbox + 1} / {allImages.length}
          </div>

          <button
            className="absolute left-4 md:left-8 z-10 text-cream/60 hover:text-copper transition-colors duration-200 p-3 hover:bg-white/5 rounded"
            onClick={e => { e.stopPropagation(); prev() }}
            aria-label="Previous"
          >
            <ChevronLeft size={36} />
          </button>

          <div
            className="relative w-full h-full max-w-5xl max-h-[85vh] mx-16 md:mx-24"
            onClick={e => e.stopPropagation()}
          >
            <Image
              key={lightbox}
              src={allImages[lightbox].src}
              alt={allImages[lightbox].label}
              fill
              className="object-contain"
              priority
            />
          </div>

          <button
            className="absolute right-4 md:right-8 z-10 text-cream/60 hover:text-copper transition-colors duration-200 p-3 hover:bg-white/5 rounded"
            onClick={e => { e.stopPropagation(); next() }}
            aria-label="Next"
          >
            <ChevronRight size={36} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-display italic text-cream/50 text-sm tracking-wide">
            {allImages[lightbox].label}
          </div>
        </div>
      )}
    </>
  )
}
