'use client'

import { useEffect, useState } from 'react'
import TallerForm from '@/components/forms/TallerForm'
import { Taller } from '@prisma/client'
import TalleresGrid from '@/components/dashboard/TalleresGrid'
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

export default function DashboardTalleresPage() {
  const [talleres, setTalleres] = useState<Taller[]>([])

  const cargarTalleres = async () => {
    const res = await fetch('/api/talleres/all')
    const data: Taller[] = await res.json()
    setTalleres(data)
  }

  const eliminarTaller = async (id: number) => {
    const res = await fetch(`/api/talleres/${id}`, { method: 'DELETE' })
    if (res.ok) cargarTalleres()
  }

  useEffect(() => {
    cargarTalleres()
  }, [])

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form">
        <TallerForm onTallerGuardado={cargarTalleres} />
      </div>
      <TalleresGrid talleres={talleres} onDelete={eliminarTaller} />
    </div>
  )
} 