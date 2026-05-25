'use client'

import { ReactNode, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiBook,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiFileText,
  FiLogOut,
  FiMenu,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '@/context/AuthContext'

const NAV_ITEMS = [
  { href: '/dashboard/noticias', label: 'Novedades', icon: FiFileText },
  { href: '/dashboard/eventos', label: 'Eventos', icon: FiCalendar },
  { href: '/dashboard/talleres', label: 'Talleres', icon: FiCalendar },
  { href: '/dashboard/asociados', label: 'Socixs', icon: FiUsers },
  { href: '/dashboard/asociados', label: 'Pagos', icon: FiDollarSign },
  { href: '/dashboard/catalogo', label: 'Catálogo', icon: FiBook },
  { href: '/dashboard/prestamos', label: 'Préstamos', icon: FiBookOpen },
  { href: '/dashboard/esperas', label: 'Lista de espera', icon: FiClock },
] as const

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Panel de administración',
  '/dashboard/noticias': 'Novedades',
  '/dashboard/eventos': 'Eventos',
  '/dashboard/talleres': 'Talleres',
  '/dashboard/asociados': 'Socixs',
  '/dashboard/catalogo': 'Catálogo',
  '/dashboard/prestamos': 'Préstamos',
  '/dashboard/esperas': 'Lista de espera',
}

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname]
  const match = Object.keys(PAGE_TITLES)
    .filter((k) => k !== '/dashboard')
    .sort((a, b) => b.length - a.length)
    .find((k) => pathname.startsWith(k))
  return match ? PAGE_TITLES[match] : 'Panel de administración'
}

interface Props {
  children: ReactNode
  userEmail: string
}

export default function DashboardShell({ children, userEmail }: Props) {
  const pathname = usePathname()
  const { logout } = useAuth()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <div className="dashboard-shell">
      {drawerOpen && (
        <button
          type="button"
          className="dashboard-overlay"
          aria-label="Cerrar menú"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside className={`dashboard-sidebar ${drawerOpen ? 'open' : ''}`}>
        <div className="dashboard-sidebar-brand">
          <Link href="/dashboard" onClick={() => setDrawerOpen(false)}>
            Biblioteca Agüero
          </Link>
          <span className="dashboard-sidebar-tagline">Panel interno</span>
        </div>

        <nav className="dashboard-sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className={`dashboard-sidebar-link ${active ? 'active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                <Icon className="dashboard-sidebar-icon" aria-hidden />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            type="button"
            className="dashboard-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú"
          >
            <FiMenu />
          </button>
          <h1 className="dashboard-topbar-title">{getPageTitle(pathname)}</h1>
          <div className="dashboard-topbar-actions">
            <span className="dashboard-topbar-user">{userEmail}</span>
            <button type="button" className="dashboard-logout-btn" onClick={() => logout()}>
              <FiLogOut aria-hidden />
              Salir
            </button>
          </div>
          <button
            type="button"
            className="dashboard-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Cerrar menú"
          >
            <FiX />
          </button>
        </header>

        <div className="dashboard-content">{children}</div>
      </div>
    </div>
  )
}
