import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'KeyWatch — Mechanical Keyboard Group Buy Tracker & Vault',
  description: 'Zero-maintenance command center for mechanical keyboard group buys, aftermarket radar alerts, and collection valuation.',
  keywords: [
    'mechanical keyboards',
    'group buy tracker',
    'geekhack',
    'mechmarket alerts',
    'custom keyboards',
    'artisan keycaps',
    'collection valuation'
  ],
  authors: [{ name: 'KeyWatch' }],
  openGraph: {
    title: 'KeyWatch — Mechanical Keyboard Group Buy Tracker & Vault',
    description: 'Track group buys, get aftermarket alerts, and manage your custom keyboard collection in one sleek place.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FAF9F5] text-[#181816] selection:bg-[#D96B27] selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}
