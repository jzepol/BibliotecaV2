'use client'

import { useEffect, useState } from 'react'
import NoticiaForm from '@/components/forms/NoticiaForm'
import { Noticia } from '@prisma/client'
import NoticiasGrid from '@/components/dashboard/NoticiasGrid'
import '@/styles/Dashboard.css'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

type NoticiaApi = Omit<Noticia, 'imagenUrl'> & { imagenUrl: string | null }

export default function DashboardNoticiasPage() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [noticiaEditada, setNoticiaEditada] = useState<Noticia | undefined>()

  const cargarNoticias = async () => {
    const res = await fetch('/api/noticias/all')
    const data: NoticiaApi[] = await res.json()
    const noticiasTransformadas: Noticia[] = data.map((n) => ({
      id: n.id,
      titulo: n.titulo,
      contenido: n.contenido,
      fecha: new Date(n.fecha),
      imagenUrl: n.imagenUrl ?? '',
    }))
    setNoticias(noticiasTransformadas)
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
        <NoticiasGrid noticias={noticias} onEdit={setNoticiaEditada} onDelete={eliminarNoticia} />
      </div>
    </div>
  )
} 