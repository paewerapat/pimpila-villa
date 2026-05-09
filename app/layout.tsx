import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PIMPILA VILLA — Grand Creek Villa | Koh Samui',
  description: 'Four Private Villas. One Timeless Sanctuary. Exclusive Living, Wrapped in Nature. Mae Nam, Koh Samui. Starting from 18.9 Million Baht.',
  icons: {
    icon: '/images/logo/logo.jpg',
    apple: '/images/logo/logo.jpg',
  },
  openGraph: {
    title: 'PIMPILA VILLA — Grand Creek Villa',
    description: 'Modern Tropical Luxury Villas on Koh Samui',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        {/* Google Fonts CDN — Thai + English */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Sarabun:ital,wght@0,300;0,400;0,700;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
