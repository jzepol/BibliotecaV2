'use client'

import Image from 'next/image'
import '@/styles/components/CardsGrid.css'

// Base interfaces
interface BaseContent {
  id: number
  titulo: string
  descripcion?: string
  imagenUrl?: string | null
  fecha: Date | string
}

interface Noticia extends BaseContent {
  contenido?: string
  imagenUrl?: string | null
}

interface Evento extends BaseContent {
  estado?: 'PROXIMAMENTE' | 'EN_CURSO' | 'FINALIZADO'
  lugar?: string
}

interface Taller extends BaseContent {
  hora?: string
  facilitador?: string
  lugar?: string
}

interface CardsGridProps<T extends BaseContent> {
  items: T[]
  type: 'noticias' | 'eventos' | 'talleres'
  onEdit?: (item: T) => void
  onDelete?: (id: number) => void
  onView?: (item: T) => void
  title?: string
  addAction?: { label: string; onClick: () => void }
}

export default function CardsGrid<T extends BaseContent>({ 
  items, 
  type, 
  onEdit, 
  onDelete, 
  onView,
  title,
  addAction 
}: CardsGridProps<T>) {
  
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

  const getCardIcon = () => {
    switch (type) {
      case 'noticias': return '📰'
      case 'eventos': return '🎉'
      case 'talleres': return '🎨'
      default: return '📄'
    }
  }

  const renderCardContent = (item: T) => {
    const isEvento = type === 'eventos'
    const isTaller = type === 'talleres'
    
    return (
      <div className={`content-card ${type}-card`}>
        <div className="content-card-image">
          {item.imagenUrl ? (
            <Image
              src={item.imagenUrl}
              alt={item.titulo}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className="content-card-image-placeholder">
              {getCardIcon()}
            </div>
          )}
        </div>

        <div className="content-card-body">
          <h3 className="content-card-title">{item.titulo}</h3>
          
          {item.descripcion && (
            <p className="content-card-description">{item.descripcion}</p>
          )}

          <div className="content-card-meta">
            <div className="content-card-date">
              {formatDate(item.fecha)}
            </div>
            
            {isEvento && (item as Evento).lugar && (
              <div className="content-card-location">
                {(item as Evento).lugar}
              </div>
            )}
            
            {isTaller && (
              <>
                {(item as Taller).hora && (
                  <div className="content-card-time">
                    {(item as Taller).hora}
                  </div>
                )}
                {(item as Taller).facilitador && (
                  <div className="content-card-facilitator">
                    {(item as Taller).facilitador}
                  </div>
                )}
                {(item as Taller).lugar && (
                  <div className="content-card-location">
                    {(item as Taller).lugar}
                  </div>
                )}
              </>
            )}
            
            {(isEvento || isTaller) && (item as Evento).estado && (
              <div className={`content-card-status ${getStatusClass((item as Evento).estado)}`}>
                {(item as Evento).estado?.replace('_', ' ')}
              </div>
            )}
          </div>

          <div className="content-card-actions">
            {onView && (
              <button 
                className="content-card-btn content-card-btn-primary"
                onClick={() => onView(item)}
              >
                👁️ Ver
              </button>
            )}
            
            {onEdit && (
              <button 
                className="content-card-btn content-card-btn-secondary"
                onClick={() => onEdit(item)}
              >
                ✏️ Editar
              </button>
            )}
            
            {onDelete && (
              <button 
                className="content-card-btn content-card-btn-danger"
                onClick={() => onDelete(item.id)}
              >
                🗑️ Eliminar
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="cards-grid">
        <div className="cards-grid-empty">
          <div className="cards-grid-empty-icon">{getCardIcon()}</div>
          <div className="cards-grid-empty-title">
            No hay {type} disponibles
          </div>
          <div className="cards-grid-empty-text">
            {addAction 
              ? `Haz clic en "${addAction.label}" para crear el primero.`
              : 'No se encontraron elementos para mostrar.'
            }
          </div>
          {addAction && (
            <button 
              className="btn btn-primary"
              onClick={addAction.onClick}
            >
              {addAction.label}
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="cards-grid">
      {(title || addAction) && (
        <div className="cards-grid-header">
          {title && <h2 className="cards-grid-title">{title}</h2>}
          {addAction && (
            <div className="cards-grid-actions">
              <button 
                className="btn btn-primary"
                onClick={addAction.onClick}
              >
                ➕ {addAction.label}
              </button>
            </div>
          )}
        </div>
      )}
      
      {items.map(renderCardContent)}
    </div>
  )
}

// Export specific types for easier usage
export type { Noticia, Evento, Taller, CardsGridProps }
