// app/dashboard/prestamos/page.tsx
'use client'

import PrestamosGrid from '@/components/dashboard/PrestamosGrid'
import DashboardTabs from '@/components/dashboard/DashboardTabs'
import '@/styles/Dashboard.css'

export default function PrestamosPage() {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <PrestamosGrid />
      </div>
    </div>
  )
}
