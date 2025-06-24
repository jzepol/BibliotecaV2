'use client'

import AsociadosGrid from '@/components/dashboard/AsociadosGrid'
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

export default function AsociadosPage() {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <AsociadosGrid />
      </div>
    </div>
  )
} 