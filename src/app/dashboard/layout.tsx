import { ReactNode } from 'react'
import { getUserFromToken } from '../../../lib/getUserFromToken'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import '@/styles/Dashboard.css'

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getUserFromToken()

  if (!user) {
    redirect('/login?from=/dashboard')
  }

  return (
    <div>
      <div className="bg-violeta text-white py-4 px-6 flex justify-between items-center">
        <div className="font-bold">
          Bienvenido, {user.email} 👋
        </div>
        <nav className="dashboard-nav">
          <Link href="/dashboard/noticias" className="dashboard-nav-link">
            Novedades
          </Link>
          <Link href="/dashboard/eventos" className="dashboard-nav-link">
            Eventos
          </Link>
          <Link href="/dashboard/talleres" className="dashboard-nav-link">
            Talleres
          </Link>
          <Link href="/dashboard/asociados" className="dashboard-nav-link">
            Socixs
          </Link>
          <Link href="/dashboard/catalogo" className="dashboard-nav-link">
            Catálogo
          </Link>
          <Link href="/dashboard/prestamos" className="dashboard-nav-link">
            Préstamo
          </Link>
          <Link href="/dashboard/esperas" className="dashboard-nav-link">
            En espera
          </Link>
        </nav>
      </div>
      {children}
    </div>
  )
}
