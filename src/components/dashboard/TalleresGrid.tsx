'use client'

import Image from 'next/image'
import '@/styles/components/CardsGrid.css'

export interface TallerSimple {
  id: number
  titulo: string
  descripcion?: string
  imagenUrl?: string | null
  fecha: Date | string
  hora?: string
  facilitador?: string
  lugar?: string
}

interface TalleresGridProps {
  talleres?: TallerSimple[]
  onDelete?: (id: number) => void
  onEdit?: (taller: TallerSimple) => void
  onAddNew?: () => void
}

export default function TalleresGrid({ 
  talleres = [], 
  onDelete, 
  onEdit,
  onAddNew 
}: TalleresGridProps) {
  
  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleView = (taller: TallerSimple) => {
    if (taller.imagenUrl) {
      window.open(taller.imagenUrl, '_blank')
    }
  }

  if (talleres.length === 0) {
    return (
      <div className="cards-grid">
        <div className="cards-grid-empty">
          <div className="cards-grid-empty-icon">🎨</div>
          <div className="cards-grid-empty-title">
            No hay talleres disponibles
          </div>
          <div className="cards-grid-empty-text">
            {onAddNew 
              ? `Haz clic en "Nuevo Taller" para crear el primero.`
              : 'No se encontraron elementos para mostrar.'
            }
          </div>
          {onAddNew && (
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              Nuevo Taller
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
          <h2 className="cards-grid-title">🎨 Talleres</h2>
          <div className="cards-grid-actions">
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              ➕ Nuevo Taller
            </button>
          </div>
        </div>
      )}
      
      {talleres.map((taller) => (
        <div key={taller.id} className="content-card taller-card">
          <div className="content-card-image">
            {taller.imagenUrl ? (
              <Image
                src={taller.imagenUrl}
                alt={taller.titulo}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="content-card-image-placeholder">
                🎨
              </div>
            )}
          </div>

          <div className="content-card-body">
            <h3 className="content-card-title">{taller.titulo}</h3>
            
            {taller.descripcion && (
              <p className="content-card-description">{taller.descripcion}</p>
            )}

            <div className="content-card-meta">
              <div className="content-card-date">
                {formatDate(taller.fecha)}
              </div>
              
              {taller.hora && (
                <div className="content-card-time">
                  {taller.hora}
                </div>
              )}
              
              {taller.facilitador && (
                <div className="content-card-facilitator">
                  {taller.facilitador}
                </div>
              )}
              
              {taller.lugar && (
                <div className="content-card-location">
                  {taller.lugar}
                </div>
              )}
            </div>

            <div className="content-card-actions">
              <button 
                className="content-card-btn content-card-btn-primary"
                onClick={() => handleView(taller)}
              >
                👁️ Ver
              </button>
              
              {onEdit && (
                <button 
                  className="content-card-btn content-card-btn-secondary"
                  onClick={() => onEdit(taller)}
                >
                  ✏️ Editar
                </button>
              )}
              
              {onDelete && (
                <button 
                  className="content-card-btn content-card-btn-danger"
                  onClick={() => onDelete(taller.id)}
                >
                  🗑️ Eliminar
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
