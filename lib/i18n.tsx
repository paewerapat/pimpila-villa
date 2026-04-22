'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

export type Locale = 'th' | 'en'

const translations = {
  th: {
    nav: {
      concept:   'โครงการ',
      location:  'ทำเล',
      plots:     'แบบบ้าน',
      floorplan: 'แปลนบ้าน',
      gallery:   'แกลเลอรี่',
      register:  'ลงทะเบียน',
      contact:   'ติดต่อเรา',
    },
    hero: {
      registerBadge:     'ลงทะเบียน',
      registerPrivilege: 'รับสิทธิพิเศษ',
      startsFrom:        'STARTS FROM',
      priceLabel:        'ราคาเริ่มต้น 18.9 ล้านบาท',
      ctaRegister:       'ลงทะเบียนรับสิทธิ์',
      ctaView:           'ดูโครงการ',
      tagline:           '"Four Private Villas. One Timeless Sanctuary. Exclusive Living, Wrapped in Nature."',
      scroll:            'Scroll',
    },
    concept: {
      label:          'THE CONCEPT',
      heading:        'ผลลัพธ์ชีวิตที่ดีกว่า',
      quote:          '"A home crafted with the love of a family — strong, attentive to every detail, and cared for as if it were our own."',
      features: [
        {
          title:    'Modern Tropical',
          subtitle: 'สถาปัตยกรรมเขตร้อน',
          desc:     'ผสมผสานสถาปัตยกรรมไทยร้อนชื้นกับดีไซน์สมัยใหม่ เน้นการระบายอากาศธรรมชาติ และความสัมพันธ์ระหว่างพื้นที่ภายในกับธรรมชาติภายนอก',
        },
        {
          title:    'Premium Construction',
          subtitle: 'คุณภาพการก่อสร้าง',
          desc:     'กำแพงอิฐแดง โครงสร้างคอนกรีตเสริมเหล็กคุณภาพสูง ผนังกันดินและน้ำที่แข็งแรง พร้อมวัสดุตกแต่งระดับพรีเมียม',
        },
        {
          title:    'Bespoke Living',
          subtitle: 'ออกแบบเพื่อคุณ',
          desc:     'ห้อง Multipurpose ที่ปรับเปลี่ยนได้ตามไลฟ์สไตล์ ห้อง Secret บนชั้นดาดฟ้า Private Pool ส่วนตัว และสวนริมคลองที่เป็นเอกลักษณ์',
        },
      ],
      storyLabel:      'THE STORY',
      storyHeading:    'ชื่อ "พิมพิลา" ตั้งขึ้นเพื่อ',
      storySubheading: 'เป็นเกียรติแด่คุณแม่',
      storyP1:         'PIMPILA ตั้งชื่อเพื่อเป็นเกียรติแก่คุณแม่ของเรา คุณพิมพิลา ผู้ที่มอบความอบอุ่น ความเข้มแข็ง และความเสียสละไม่สิ้นสุดให้กับครอบครัว',
      storyP2:         'ตัวอักษรภาษาไทยในโลโก้เขียนด้วยลายมือจริงของท่าน สะท้อนถึงความจริงใจ มรดก และแรงบันดาลใจด้วยความรักที่อยู่เบื้องหลังโครงการนี้',
    },
    location: {
      label:     'SITE ANALYSIS',
      heading:   'ทำเลที่ตั้ง',
      address:   'Mae Nam Soi 1 Road, Mae Nam, Koh Samui, Surat Thani',
      coords:    'พิกัด: 9°33\'34.1"N 100°00\'07.7"E',
      transport: 'การเดินทาง',
      air:       'ทางอากาศ',
      airDesc:   'สุวรรณภูมิ → สมุย (1 ชม.) → Pimpila Villa (25 นาที)',
      land:      'ทางบก + เรือ',
      landDesc:  'กรุงเทพ → เฟอร์รี่สุราษฎร์ (9-10 ชม.) → ท่าเรือนาทอน → Pimpila Villa (25 นาที)',
      nearby:    'สถานที่ใกล้เคียง',
      nearbyItems: [
        { icon: '✈️', label: 'สนามบินสมุย',     dist: '25 นาที' },
        { icon: '🏥', label: 'Bangkok Hospital', dist: '20 นาที' },
        { icon: '🛒', label: 'Makro / Big C',    dist: '15-17 นาที' },
        { icon: '🏫', label: 'B-Ischool',        dist: '5 นาที'  },
        { icon: '🚢', label: 'Nathon Pier',      dist: '25 นาที' },
        { icon: '🏪', label: 'Supercheap',       dist: '12 นาที' },
      ],
    },
    plots: {
      label:        'RESIDENCES',
      heading:      'แปลงที่ดิน',
      subtitle:     '4 Private Villas · เริ่มต้น 18.9 ล้านบาท',
      plotLabel:    'PLOT',
      landArea:     'พื้นที่ดิน',
      usableArea:   'พื้นที่ใช้สอย',
      pool:         'สระว่ายน้ำ',
      inquire:      'สอบถามราคา',
      sqm:          'ตร.ม.',
      specs: [
        { label: '3 ห้องนอน',    sub: '+ Secret Room'   },
        { label: '4 ห้องน้ำ',    sub: 'Hotel-inspired'  },
        { label: 'Private Pool', sub: '8×4 เมตร'        },
        { label: '2 ที่จอดรถ',  sub: 'Covered Parking' },
      ],
    },
    gallery: {
      label:     'GALLERY',
      heading:   'แกลเลอรี่',
      viewLarge: 'ดูภาพใหญ่',
    },
    floorplan: {
      label:   'FLOOR PLANS',
      heading: 'แปลนบ้าน',
      floors: [
        {
          tab: 'Ground',
          label: 'ชั้น 1 · Ground Floor',
          areas: [
            'ห้องนั่งเล่น Living Room',
            'ห้องครัว Kitchen (ระบบดูดควัน)',
            'ห้องรับประทานอาหาร 8 ที่นั่ง',
            'ห้องน้ำรับแขก Guest Bathroom',
            'ห้อง Multipurpose (ปรับใช้ได้หลายรูปแบบ)',
            'สระว่ายน้ำส่วนตัว 8×4 ม.',
            'ที่จอดรถ 2 คัน',
            'ห้องซักรีด Laundry',
            'สวน Garden Area',
          ],
        },
        {
          tab: '2nd',
          label: 'ชั้น 2 · Second Floor',
          areas: [
            'Master Suite + Walk-in Closet',
            'ห้องน้ำ Master (Hotel-inspired)',
            '2 ห้องนอน Signature Bedrooms',
            'ห้องน้ำร่วม Shared Bathroom',
            'ระเบียง Second Floor Balcony',
            'ทางเข้าห้อง Secret Room',
          ],
        },
        {
          tab: 'Attic',
          label: 'ดาดฟ้า · Attic Secret Room',
          areas: [
            'Attic Secret Room (ห้องส่วนตัวบนชั้นดาดฟ้า)',
            'ปรับใช้ได้: Meditation / Work / Creative Space',
            'ความเป็นส่วนตัวสูงสุด',
          ],
        },
      ],
    },
    register: {
      label:   'EXCLUSIVE PRIVILEGES',
      heading: 'ลงทะเบียนรับสิทธิพิเศษ',
      desc:    'ลงทะเบียนเพื่อรับข้อมูลเพิ่มเติม ราคาพิเศษ และนัดหมายเยี่ยมชมโครงการ',
      privacy: 'ข้อมูลของท่านจะถูกเก็บเป็นความลับ',
    },
    cta: {
      badge:   'LIMITED · 4 UNITS ONLY',
      heading: 'เหลือเพียง 4 หลังเท่านั้น',
      sub:     'เริ่มต้น 18.9 ล้านบาท · Mae Nam Koh Samui',
      button:  'ลงทะเบียนรับสิทธิ์พิเศษ',
    },
    footer: {
      contact:  'ติดต่อเรา',
      hours:    'จ–อา 9:00–18:00 น.',
      links:    'ลิงก์',
      navLinks: [
        ['โครงการ',    '#concept'   ],
        ['ทำเลที่ตั้ง', '#location'  ],
        ['แปลงที่ดิน',  '#plots'     ],
        ['แปลนบ้าน',   '#floorplan' ],
        ['แกลเลอรี่',  '#gallery'   ],
        ['ลงทะเบียน',  '#register'  ],
      ] as [string, string][],
      disclaimer: 'ราคา สี วัสดุ และรายละเอียดอาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งล่วงหน้า',
    },
  },

  // ─────────────────────────────────────────── ENGLISH ───
  en: {
    nav: {
      concept:   'Concept',
      location:  'Location',
      plots:     'Residences',
      floorplan: 'Floor Plans',
      gallery:   'Gallery',
      register:  'Register',
      contact:   'Contact',
    },
    hero: {
      registerBadge:     'Register',
      registerPrivilege: 'Receive Exclusive Privileges',
      startsFrom:        'STARTS FROM',
      priceLabel:        'Starting from 18.9 Million Baht',
      ctaRegister:       'Register for Privileges',
      ctaView:           'View Project',
      tagline:           '"Four Private Villas. One Timeless Sanctuary. Exclusive Living, Wrapped in Nature."',
      scroll:            'Scroll',
    },
    concept: {
      label:          'THE CONCEPT',
      heading:        'A Better Way of Living',
      quote:          '"A home crafted with the love of a family — strong, attentive to every detail, and cared for as if it were our own."',
      features: [
        {
          title:    'Modern Tropical',
          subtitle: 'Tropical Architecture',
          desc:     'A fusion of tropical Thai architecture with modern design, emphasizing natural ventilation and the seamless relationship between interior spaces and the surrounding nature.',
        },
        {
          title:    'Premium Construction',
          subtitle: 'Construction Quality',
          desc:     'Red brick walls, high-quality reinforced concrete structures, strong retaining and waterproof walls, complemented by premium-grade finishing materials.',
        },
        {
          title:    'Bespoke Living',
          subtitle: 'Designed for You',
          desc:     'Multipurpose rooms that adapt to your lifestyle, a Secret Room on the rooftop, a private pool, and a distinctive canal-side garden.',
        },
      ],
      storyLabel:      'THE STORY',
      storyHeading:    'The Name "Pimpila" Was Created to',
      storySubheading: 'Honor Our Mother',
      storyP1:         'PIMPILA was named in honor of our mother, Khun Pimpila, who gave our family boundless warmth, strength, and selfless devotion.',
      storyP2:         'The Thai letters in the logo are written in her own handwriting, reflecting the sincerity, heritage, and loving inspiration behind this project.',
    },
    location: {
      label:     'SITE ANALYSIS',
      heading:   'Location',
      address:   'Mae Nam Soi 1 Road, Mae Nam, Koh Samui, Surat Thani',
      coords:    'Coordinates: 9°33\'34.1"N 100°00\'07.7"E',
      transport: 'Getting There',
      air:       'By Air',
      airDesc:   'Suvarnabhumi → Samui (1 hr) → Pimpila Villa (25 min)',
      land:      'By Land + Ferry',
      landDesc:  'Bangkok → Surat Thani Ferry (9–10 hrs) → Nathon Pier → Pimpila Villa (25 min)',
      nearby:    'Nearby Places',
      nearbyItems: [
        { icon: '✈️', label: 'Samui Airport',    dist: '25 min'    },
        { icon: '🏥', label: 'Bangkok Hospital', dist: '20 min'    },
        { icon: '🛒', label: 'Makro / Big C',    dist: '15–17 min' },
        { icon: '🏫', label: 'B-Ischool',        dist: '5 min'     },
        { icon: '🚢', label: 'Nathon Pier',      dist: '25 min'    },
        { icon: '🏪', label: 'Supercheap',       dist: '12 min'    },
      ],
    },
    plots: {
      label:        'RESIDENCES',
      heading:      'Land Plots',
      subtitle:     '4 Private Villas · Starting from 18.9 Million Baht',
      plotLabel:    'PLOT',
      landArea:     'Land Area',
      usableArea:   'Usable Area',
      pool:         'Swimming Pool',
      inquire:      'Inquire for Price',
      sqm:          'sqm',
      specs: [
        { label: '3 Bedrooms',      sub: '+ Secret Room'   },
        { label: '4 Bathrooms',     sub: 'Hotel-inspired'  },
        { label: 'Private Pool',    sub: '8×4 Metres'      },
        { label: '2 Parking Spaces', sub: 'Covered Parking' },
      ],
    },
    gallery: {
      label:     'GALLERY',
      heading:   'Gallery',
      viewLarge: 'View Larger',
    },
    floorplan: {
      label:   'FLOOR PLANS',
      heading: 'Floor Plans',
      floors: [
        {
          tab: 'Ground',
          label: '1st Floor · Ground Floor',
          areas: [
            'Living Room',
            'Kitchen (with Extractor System)',
            'Dining Room (8 Seats)',
            'Guest Bathroom',
            'Multipurpose Room (Adaptable for Various Uses)',
            'Private Pool 8×4 m',
            '2-Car Parking',
            'Laundry Room',
            'Garden Area',
          ],
        },
        {
          tab: '2nd',
          label: '2nd Floor · Second Floor',
          areas: [
            'Master Suite + Walk-in Closet',
            'Master Bathroom (Hotel-inspired)',
            '2 Signature Bedrooms',
            'Shared Bathroom',
            'Second Floor Balcony',
            'Entrance to Secret Room',
          ],
        },
        {
          tab: 'Attic',
          label: 'Rooftop · Attic Secret Room',
          areas: [
            'Attic Secret Room (Private Room on the Rooftop)',
            'Adaptable for: Meditation / Work / Creative Space',
            'Maximum Privacy',
          ],
        },
      ],
    },
    register: {
      label:   'EXCLUSIVE PRIVILEGES',
      heading: 'Register for Exclusive Privileges',
      desc:    'Register to receive more information, special pricing, and to schedule a project visit.',
      privacy: 'Your information will be kept strictly confidential.',
    },
    cta: {
      badge:   'LIMITED · 4 UNITS ONLY',
      heading: 'Only 4 Units Remaining',
      sub:     'Starting from 18.9 Million Baht · Mae Nam, Koh Samui',
      button:  'Register for Exclusive Privileges',
    },
    footer: {
      contact:  'Contact Us',
      hours:    'Mon–Sun 9:00 AM – 6:00 PM',
      links:    'Links',
      navLinks: [
        ['Concept',     '#concept'   ],
        ['Location',    '#location'  ],
        ['Residences',  '#plots'     ],
        ['Floor Plans', '#floorplan' ],
        ['Gallery',     '#gallery'   ],
        ['Register',    '#register'  ],
      ] as [string, string][],
      disclaimer: 'Prices, colors, materials, and details are subject to change without prior notice.',
    },
  },
} as const

export type T = typeof translations.th

interface LangContextValue {
  locale: Locale
  t: T
  setLocale: (l: Locale) => void
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('th')
  return (
    <LangContext.Provider value={{ locale, t: translations[locale] as T, setLocale }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
