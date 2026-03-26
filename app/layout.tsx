import type { Metadata } from 'next'
import { Barlow_Condensed, IM_Fell_English } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
})

const imFellEnglish = IM_Fell_English({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: 'Anillo de Dovah',
  description: 'El anillo legendario forjado en los confines del destino. Artefacto de poder incalculable.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/iconSK.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/iconSK.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/iconSK.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-/iconSK.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${barlowCondensed.variable} ${imFellEnglish.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
