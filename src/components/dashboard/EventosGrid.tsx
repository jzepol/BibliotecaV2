'use client'

import Image from 'next/image'
import '@/styles/components/CardsGrid.css'

export interface EventoSimple {
  id: number
  titulo: string
  descripcion?: string
  imagenUrl?: string | null
  fecha: Date | string
  estado?: string
  lugar?: string
}

interface EventosGridProps {
  eventos?: EventoSimple[]
  onEdit: (evento: EventoSimple) => void
  onDelete: (id: number) => void
  onAddNew?: () => void
}

export default function EventosGrid({ 
  eventos = [], 
  onEdit, 
  onDelete, 
  onAddNew 
}: EventosGridProps) {
  
  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getStatusClass = (status?: string) => {
    if (!status) return ''
    switch (status.toLowerCase().replace(' ', '-')) {
      case 'activo':
      case 'próximo':
      case 'proximo':
        return 'activo'
      case 'en-curso':
      case 'en-curso':
        return 'en-curso'
      case 'finalizado':
      case 'inactivo':
      case 'de-baja':
        return 'finalizado'
      default:
        return 'activo'
    }
  }

  const handleView = (evento: EventoSimple) => {
    if (evento.imagenUrl) {
      window.open(evento.imagenUrl, '_blank')
    }
  }

  if (eventos.length === 0) {
    return (
      <div className="cards-grid">
        <div className="cards-grid-empty">
          <div className="cards-grid-empty-icon">🎉</div>
          <div className="cards-grid-empty-title">
            No hay eventos disponibles
          </div>
          <div className="cards-grid-empty-text">
            {onAddNew 
              ? `Haz clic en "Nuevo Evento" para crear el primero.`
              : 'No se encontraron elementos para mostrar.'
            }
          </div>
          {onAddNew && (
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              Nuevo Evento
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
          <h2 className="cards-grid-title">🎉 Eventos</h2>
          <div className="cards-grid-actions">
            <button 
              className="btn btn-primary"
              onClick={onAddNew}
            >
              ➕ Nuevo Evento
            </button>
          </div>
        </div>
      )}
      
      {eventos.map((evento) => (
        <div key={evento.id} className="content-card evento-card">
          <div className="content-card-image">
            {evento.imagenUrl ? (
              <Image
                src={evento.imagenUrl}
                alt={evento.titulo}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="content-card-image-placeholder">
                🎉
              </div>
            )}
          </div>

          <div className="content-card-body">
            <h3 className="content-card-title">{evento.titulo}</h3>
            
            {evento.descripcion && (
              <p className="content-card-description">{evento.descripcion}</p>
            )}

            <div className="content-card-meta">
              <div className="content-card-date">
                {formatDate(evento.fecha)}
              </div>
              
              {evento.lugar && (
                <div className="content-card-location">
                  {evento.lugar}
                </div>
              )}
              
              {evento.estado && (
                <div className={`content-card-status ${getStatusClass(evento.estado)}`}>
                  {evento.estado.replace('_', ' ')}
                </div>
              )}
            </div>

            <div className="content-card-actions">
              <button 
                className="content-card-btn content-card-btn-primary"
                onClick={() => handleView(evento)}
              >
                👁️ Ver
              </button>
              
              <button 
                className="content-card-btn content-card-btn-secondary"
                onClick={() => onEdit(evento)}
              >
                ✏️ Editar
              </button>
              
              <button 
                className="content-card-btn content-card-btn-danger"
                onClick={() => onDelete(evento.id)}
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
