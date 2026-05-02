'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '@/styles/Dashboard.css'

export default function DashboardTabs() {
  const pathname = usePathname()

  const tabs = [
    { href: '/dashboard/noticias', label: 'Novedades' },
    { href: '/dashboard/eventos', label: 'Eventos' },
    { href: '/dashboard/talleres', label: 'Talleres' },
    { href: '/dashboard/asociados', label: 'Socixs' },
    { href: '/dashboard/catalogo', label: 'Catálogo' },
    { href: '/dashboard/prestamos', label: 'Préstamo' },
    { href: '/dashboard/esperas', label: 'Lista de espera' },
  ]

  return (
    <div className="dashboard-tabs">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`dashboard-tab-button ${pathname.startsWith(tab.href) ? 'active' : ''}`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  )
} 