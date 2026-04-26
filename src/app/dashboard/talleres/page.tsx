'use client'

import { useEffect, useState } from 'react'
import TallerForm from '@/components/forms/TallerForm'
import TalleresGrid, { type TallerSimple } from '@/components/dashboard/TalleresGrid'
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

export default function DashboardTalleresPage() {
  const [talleres, setTalleres] = useState<TallerSimple[]>([])
  const [tallerEditado, setTallerEditado] = useState<TallerSimple | undefined>()

  const cargarTalleres = async () => {
    const res = await fetch('/api/talleres/all')
    const data: TallerSimple[] = await res.json()
    setTalleres(data)
  }

  const eliminarTaller = async (id: number) => {
    const res = await fetch(`/api/talleres/${id}`, { method: 'DELETE' })
    if (res.ok) cargarTalleres()
  }

  const handleEditarTaller = (taller: TallerSimple) => {
    setTallerEditado({
      id: taller.id,
      titulo: taller.titulo,
      descripcion: taller.descripcion ?? '',
      imagenUrl: taller.imagenUrl ?? '',
      fecha: typeof taller.fecha === 'string' ? taller.fecha.split('T')[0] : new Date(taller.fecha).toISOString().split('T')[0],
      hora: taller.hora ?? '',
      facilitador: taller.facilitador ?? '',
    })
  }

  useEffect(() => {
    cargarTalleres()
  }, [])

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <TallerForm 
          tallerEditado={tallerEditado}
          onTallerGuardado={cargarTalleres} 
        />
        <TalleresGrid 
          talleres={talleres} 
          onDelete={eliminarTaller}
          onEdit={handleEditarTaller}
          onAddNew={() => setTallerEditado(undefined)}
        />
      </div>
    </div>
  )
}