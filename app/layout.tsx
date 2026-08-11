import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { CookieConsent } from '@/components/site/cookie-consent'
import { Toaster } from '@/components/site/toaster'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
})

const siteUrl = 'https://lani-blings-blooms.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lani Blings & Blooms — Luxury Jewelry & Premium Fragrances',
    template: '%s | Lani Blings & Blooms',
  },
  description:
    'Discover timeless jewelry, premium perfumes and elegant accessories that define your unique style. Affordable luxury with fast nationwide delivery across Nigeria.',
  keywords: [
    'luxury jewelry',
    'premium perfumes',
    'gift sets',
    'necklaces',
    'bracelets',
    'earrings',
    'rings',
    'Lani Blings and Blooms',
    'Lagos jewelry',
  ],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    title: 'Lani Blings & Blooms — Luxury Jewelry & Premium Fragrances',
    description:
      'Timeless jewelry, premium perfumes and elegant accessories. Affordable luxury, delivered nationwide.',
    url: siteUrl,
    siteName: 'Lani Blings & Blooms',
    images: [{ url: '/images/hero.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lani Blings & Blooms — Luxury Jewelry & Premium Fragrances',
    description:
      'Timeless jewelry, premium perfumes and elegant accessories. Affordable luxury, delivered nationwide.',
    images: ['/images/hero.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F6F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0D0D0D' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${poppins.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <CookieConsent />
          <Toaster />
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
