import '@/styles/main.css'
import '@/styles/design-system.css'
import '@/styles/components/Toast.css'
import Header from '@/components/landing/Header'
import Footer from '@/components/landing/Footer'
import HorarioDesplegable from '@/components/horarios/HorarioDesplegable'
import { AuthProvider } from '@/context/AuthContext'
import { ToastProvider } from '@/context/ToastContext'
import GlobalToastContainer from '@/components/common/GlobalToastContainer'

import { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Biblioteca Popular Aguero',
  description: 'Biblioteca Popular Aguero - Espacio cultural y educativo',
  keywords: [
    'Biblioteca Villa Mercedes',
    'Antonio Esteban Agüero',
    'biblioteca popular',
    'eventos culturales Villa Mercedes',
    'lectura autogestiva',
    'biblioteca pública',
    'cultura San Luis'
  ],
  authors: [{ name: 'Biblioteca Popular Antonio Esteban Agüero' }],
  creator: 'Biblioteca Esteban Agüero',
  generator: 'Next.js',
  openGraph: {
    title: 'Biblioteca Popular Antonio Esteban Agüero',
    description:
      'Promoviendo la lectura y la cultura en Villa Mercedes, San Luis. Conocé nuestros talleres, eventos, convocatorias y más.',
    url: 'https://biblioaguero.com.ar',
    siteName: 'Biblioteca Esteban Agüero',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: 'https://biblioaguero.com.ar/logo.png', 
        width: 800,
        height: 600,
        alt: 'Logo Biblioteca Esteban Agüero',
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  icons: {
    icon: '/favicon.ico',
  }
}

function ToastLayout({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      {children}
      <GlobalToastContainer />
    </ToastProvider>
  )
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className={inter.className}>
        <AuthProvider>
          <ToastLayout>
            <div className="layout-body">
              <Header />
              <main className="layout-main">{children}</main>
              <HorarioDesplegable />
              <Footer />
            </div>
          </ToastLayout>
        </AuthProvider>
      </body>
    </html>
  )
}
