'use client'

import { useEffect, useState } from 'react'
import NoticiaForm from '@/components/forms/NoticiaForm'
import type { Noticia } from '@/components/forms/NoticiaForm'
import NoticiasGrid, { type NoticiaSimple } from '@/components/dashboard/NoticiasGrid'
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

type NoticiaApi = Omit<Noticia, 'imagenUrl'> & { imagenUrl: string | null; fecha: string }

export default function DashboardNoticiasPage() {
  const [noticias, setNoticias] = useState<NoticiaApi[]>([])
  const [noticiaEditada, setNoticiaEditada] = useState<Noticia | undefined>()

  const cargarNoticias = async () => {
    const res = await fetch('/api/noticias/all')
    const data: NoticiaApi[] = await res.json()
    setNoticias(data)
  }

  const handleEditarNoticia = (noticia: NoticiaSimple) => {
    setNoticiaEditada({
      id: noticia.id,
      titulo: noticia.titulo,
      contenido: noticia.contenido ?? '',
      imagenUrl: noticia.imagenUrl ?? '',
    })
  }

  const eliminarNoticia = async (id: number) => {
    const res = await fetch(`/api/noticias/${id}`, { method: 'DELETE' })
    if (res.ok) cargarNoticias()
  }

  useEffect(() => {
    cargarNoticias()
  }, [])

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel de Administración</h1>
      <DashboardTabs />
      <div className="dashboard-form form-fullwidth">
        <NoticiaForm noticiaEditada={noticiaEditada} onNoticiaGuardada={cargarNoticias} />
        <NoticiasGrid 
          noticias={noticias} 
          onEdit={handleEditarNoticia} 
          onDelete={eliminarNoticia}
          onAddNew={() => setNoticiaEditada(undefined)}
        />
      </div>
    </div>
  )
} 