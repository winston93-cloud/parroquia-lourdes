import type { Metadata } from 'next'
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Inter,
  Lora,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import { VistaProvider } from '@/context/VistaContext'
import { VistaSwitcher } from '@/components/VistaSwitcher'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Parroquia Nuestra Señora de Lourdes | Ciudad Madero',
  description:
    'Portal oficial de la Parroquia de Nuestra Señora de Lourdes (Ciudad Madero / Tampico). Horarios de misa, sacramentos, comunidad y ubicación. Un lugar de fe, esperanza y amor.',
  openGraph: {
    title: 'Parroquia Nuestra Señora de Lourdes',
    description: 'Un lugar de fe, esperanza y amor.',
    locale: 'es_MX',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-MX"
      className={`${playfair.variable} ${jakarta.variable} ${cormorant.variable} ${lora.variable} ${outfit.variable} ${plexMono.variable} ${inter.variable}`}
    >
      <body>
        <VistaProvider>
          <VistaSwitcher />
          {children}
        </VistaProvider>
      </body>
    </html>
  )
}
