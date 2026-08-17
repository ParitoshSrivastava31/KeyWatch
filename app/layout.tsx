import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KeyWatch - Mechanical Keyboard Group Buy Tracker',
  description: 'Track group buys, get alerts, and manage your keyboard collection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
