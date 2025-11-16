import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TireExpress Mobile - Professional Mobile Tire Service',
  description: 'Professional mobile tire service that comes to you. Tire replacement, repair, and maintenance at your location.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
