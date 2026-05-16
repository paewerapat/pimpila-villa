'use client'
import Image from 'next/image'

const sections = [
  {
    key: 'exterior',
    label: 'Exterior',
    images: [
      '/images/gallery/exterior/cta-banner-1.jpg',
      '/images/gallery/exterior/cta-banner-2.jpg',
    ],
  },
  {
    key: 'interior',
    label: 'Interior',
    images: [
      '/images/gallery/interior/cta-banner-1.jpg',
      '/images/gallery/interior/cta-banner-2.jpg',
    ],
  },
]

export default function PropertyGallerySection() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10 space-y-8">
      {sections.map((sec) => (
        <div key={sec.key}>
          <p className="font-body text-[11px] tracking-[0.35em] uppercase text-forest/60 mb-3">
            {sec.label}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {sec.images.map((src, ii) => (
              <div key={ii} className="gallery-item relative overflow-hidden group">
                <div
                  className="relative w-full bg-forest-dark"
                  style={{ aspectRatio: '16/10' }}
                >
                  <Image
                    src={src}
                    alt={`${sec.label} ${ii + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
