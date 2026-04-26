'use client'

import { useEffect, useState } from 'react'
import EventoForm from '@/components/forms/EventoForm'
import { Evento } from '@prisma/client'
import EventosGrid from '@/components/dashboard/EventosGrid'
import type { EventoSimple } from '@/components/dashboard/EventosGrid' 
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

export default function DashboardEventosPage() {
  const [eventos, setEventos] = useState<Evento[]>([])
  const [eventoEditado, setEventoEditado] = useState<Evento | undefined>()

  const cargarEventos = async () => {
    const res = await fetch('/api/eventos/all')
    const data: Evento[] = await res.json()

    const eventosTransformados: Evento[] = data.map((e) => ({
      ...e,
      fecha: new Date(e.fecha),
      descripcion: e.descripcion ?? '',   
    }))
    setEventos(eventosTransformados)
  }

  const eliminarEvento = async (id: number) => {
    const res = await fetch(`/api/eventos/${id}`, { method: 'DELETE' })
    if (res.ok) cargarEventos()
  }

  useEffect(() => {
    cargarEventos()
  }, [])

  const handleEditarEvento = (evento: EventoSimple) => {
    setEventoEditado({
      id: evento.id,
      titulo: evento.titulo,
      descripcion: evento.descripcion ?? '',
      imagenUrl: evento.imagenUrl ?? '',
      fecha: new Date(evento.fecha),
      estado: evento.estado as 'PROXIMAMENTE' | 'EN_CURSO' | 'FINALIZADO',
    })
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <EventoForm
          eventoEditado={
            eventoEditado
              ? {
                  ...eventoEditado,
                  fecha: eventoEditado.fecha.toISOString().split('T')[0],
                }
              : undefined
          }
          onEventoGuardado={cargarEventos}
        />
        <EventosGrid 
          eventos={eventos} 
          onEdit={handleEditarEvento} 
          onDelete={eliminarEvento} 
        />
      </div>
    </div>
  )
}