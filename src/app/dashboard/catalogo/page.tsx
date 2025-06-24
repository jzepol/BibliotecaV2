'use client'

import CatalogoGrid from '@/components/dashboard/CatalogoGrid'
import DashboardTabs from '@/components/dashboard/DashboardTabs'
import '@/styles/Dashboard.css'

export default function CatalogoPage() {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <CatalogoGrid />
      </div>
    </div>
  )
}
