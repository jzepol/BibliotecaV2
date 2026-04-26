'use client'

import Image from 'next/image'
import '@/styles/components/CardsGrid.css'

export interface NoticiaSimple {
  id?: number
  titulo: string
  contenido?: string
  imagenUrl?: string | null
  fecha?: string
}

interface NoticiasGridProps {
  noticias?: NoticiaSimple[]
  onEdit: (noticia: NoticiaSimple) => void
  onDelete: (id: number) => void
  onAddNew?: () => void
}

export default function NoticiasGrid({ 
  noticias = [], 
  onEdit, 
  onDelete, 
  onAddNew 
}: NoticiasGridProps) {
  
  const formatDate = (date: string | undefined) => {
    if (!date) return ''
    const d = new Date(date)
    return d.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleView = (noticia: NoticiaSimple) => {
    if (noticia.imagenUrl) {
      window.open(noticia.imagenUrl, '_blank')
    }
  }

  if (noticias.length === 0) {
    return (
      <div className="cards-grid">
        <div className="cards-grid-empty">
          <div className="cards-grid-empty-icon">📰</div>
          <div className="cards-grid-empty-title">
            No hay noticias disponibles
          </div>
          <div className="cards-grid-empty-text">
            {onAddNew 
              ? `Haz clic en "Nueva Noticia" para crear la primera.`
              : 'No se encontraron elementos para mostrar.'
            }
          </div>
          {onAddNew && (
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              Nueva Noticia
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="cards-grid">
      {(onAddNew) && (
        <div className="cards-grid-header">
          <h2 className="cards-grid-title">📰 Novedades</h2>
          <div className="cards-grid-actions">
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              ➕ Nueva Noticia
            </button>
          </div>
        </div>
      )}
      
      {noticias.map((noticia) => (
        <div key={noticia.id} className="content-card noticia-card">
          <div className="content-card-image">
            {noticia.imagenUrl ? (
              <Image
                src={noticia.imagenUrl}
                alt={noticia.titulo}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="content-card-image-placeholder">
                📰
              </div>
            )}
          </div>

          <div className="content-card-body">
            <h3 className="content-card-title">{noticia.titulo}</h3>
            
            {noticia.contenido && (
              <p className="content-card-description">{noticia.contenido}</p>
            )}

            <div className="content-card-meta">
              <div className="content-card-date">
                {formatDate(noticia.fecha)}
              </div>
            </div>

            <div className="content-card-actions">
              <button 
                className="content-card-btn content-card-btn-primary"
                onClick={() => handleView(noticia)}
              >
                👁️ Ver
              </button>
              
              <button 
                className="content-card-btn content-card-btn-secondary"
                onClick={() => onEdit(noticia)}
              >
                ✏️ Editar
              </button>
              
              <button 
                className="content-card-btn content-card-btn-danger"
                onClick={() => noticia.id && onDelete(noticia.id)}
              >
                🗑️ Eliminar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
