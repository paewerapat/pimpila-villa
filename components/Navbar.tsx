'use client'
import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import Image from 'next/image'
import { useLang } from '@/lib/i18n'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const { locale, t, setLocale } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: t.nav.concept,   href: '#concept'   },
    { label: t.nav.location,  href: '#location'  },
    { label: t.nav.plots,     href: '#plots'     },
    { label: t.nav.floorplan, href: '#floorplan' },
    { label: t.nav.gallery,   href: '#gallery'   },
    { label: t.nav.register,  href: '#register'  },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-scrolled' : 'bg-gradient-to-b from-forest-dark/80 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center">
          <Image
            src="/images/logo/logo.jpg"
            alt="PIMPILA Grand Creek Villa"
            width={420}
            height={144}
            className="h-20 sm:h-24 w-auto"
            priority
          />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(l => (
            <a key={l.href} href={l.href}
               className="font-body text-[12px] tracking-widest uppercase text-cream/80 hover:text-copper transition-colors duration-300">
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: lang toggle + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language switcher */}
          <div className="flex items-center border border-copper/30 overflow-hidden">
            <button
              onClick={() => setLocale('th')}
              className={`font-body text-[10px] tracking-widest px-3 py-1.5 transition-all duration-200 ${locale === 'th' ? 'bg-copper text-forest font-semibold' : 'text-cream/60 hover:text-copper'}`}
            >
              TH
            </button>
            <button
              onClick={() => setLocale('en')}
              className={`font-body text-[10px] tracking-widest px-3 py-1.5 transition-all duration-200 ${locale === 'en' ? 'bg-copper text-forest font-semibold' : 'text-cream/60 hover:text-copper'}`}
            >
              EN
            </button>
          </div>

          <a href="tel:+66622233759"
             className="flex items-center gap-2 border border-copper/50 text-copper px-4 py-2 text-[11px] tracking-widest font-body hover:bg-copper hover:text-forest transition-all duration-300">
            <Phone size={12} />
            {t.nav.contact}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden text-cream/90 p-1" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-forest-dark/97 backdrop-blur-sm border-t border-copper/20">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
               className="block px-6 py-4 font-body text-[12px] tracking-widest uppercase text-cream/80 hover:text-copper hover:bg-forest/50 border-b border-white/5 transition-colors duration-200">
              {l.label}
            </a>
          ))}

          {/* Mobile lang switcher + contact */}
          <div className="px-6 py-4 flex items-center gap-3">
            <div className="flex items-center border border-copper/30 overflow-hidden">
              <button
                onClick={() => setLocale('th')}
                className={`font-body text-[10px] tracking-widest px-3 py-2 transition-all duration-200 ${locale === 'th' ? 'bg-copper text-forest font-semibold' : 'text-cream/60'}`}
              >
                TH
              </button>
              <button
                onClick={() => setLocale('en')}
                className={`font-body text-[10px] tracking-widest px-3 py-2 transition-all duration-200 ${locale === 'en' ? 'bg-copper text-forest font-semibold' : 'text-cream/60'}`}
              >
                EN
              </button>
            </div>
            <a href="tel:+66622233759"
               className="flex-1 flex items-center justify-center gap-2 border border-copper/50 text-copper px-6 py-3 text-[11px] tracking-widest font-body">
              <Phone size={12} />
              {t.nav.contact}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
