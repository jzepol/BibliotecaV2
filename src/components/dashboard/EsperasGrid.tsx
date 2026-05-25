'use client'

import { useState } from 'react'
import '@/styles/components/EsperasGrid.css'

interface Espera {
  id: number
  asociado: {
    id: number
    apellido: string
    nombre: string
    email: string
  }
  libro: {
    id: number
    titulo: string
    autor?: string | null
    ISBN?: string | null
  }
  fechaEspera: Date
  comentario?: string | null
  estado: 'ACTIVA' | 'CANCELADA' | 'COMPLETADA'
}

interface Props {
  esperas: Espera[]
  onActualizarEstado: (id: number, estado: 'ACTIVA' | 'CANCELADA' | 'COMPLETADA') => void
  onEliminar: (id: number) => void
}

export default function EsperasGrid({ esperas, onActualizarEstado, onEliminar }: Props) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(esperas.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const esperasPaginadas = esperas.slice(startIndex, endIndex)

  const getEstadoClass = (estado: string) => {
    switch (estado) {
      case 'ACTIVA': return 'estado-activa'
      case 'CANCELADA': return 'estado-cancelada'
      case 'COMPLETADA': return 'estado-completada'
      default: return ''
    }
  }

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case 'ACTIVA': return 'Activa'
      case 'CANCELADA': return 'Cancelada'
      case 'COMPLETADA': return 'Completada'
      default: return estado
    }
  }

  return (
    <div className="esperas-grid-container">
      <div className="esperas-header">
        <h2>Lista de Espera</h2>
        <p className="esperas-count">
          Total de reservas: <strong>{esperas.length}</strong>
        </p>
      </div>

      <div className="esperas-table-wrapper">
        <table className="esperas-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Asociado</th>
              <th>Libro</th>
              <th>Estado</th>
              <th>Comentario</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {esperasPaginadas.map((espera) => (
              <tr key={espera.id} className={getEstadoClass(espera.estado)}>
                <td>{new Date(espera.fechaEspera).toLocaleDateString()}</td>
                <td>{espera.asociado.apellido}, {espera.asociado.nombre}</td>
                <td>
                  {espera.libro.titulo.length > 40 
                    ? espera.libro.titulo.substring(0, 40) + '...' 
                    : espera.libro.titulo
                  }
                  {espera.libro.autor && ` (${espera.libro.autor})`}
                </td>
                <td>
                  <span className={`estado-badge ${getEstadoClass(espera.estado)}`}>
                    {getEstadoLabel(espera.estado)}
                  </span>
                </td>
                <td>{espera.comentario || '-'}</td>
                <td>
                  <div className="acciones-container">
                    {espera.estado === 'ACTIVA' && (
                      <>
                        <button
                          className="btn-accion cancelar"
                          onClick={() => onActualizarEstado(espera.id, 'CANCELADA')}
                          title="Cancelar reserva"
                        >
                          ❌
                        </button>
                        <button
                          className="btn-accion completar"
                          onClick={() => onActualizarEstado(espera.id, 'COMPLETADA')}
                          title="Completar reserva y crear préstamo"
                        >
                          ✅
                        </button>
                      </>
                    )}
                    <button
                      className="btn-accion eliminar"
                      onClick={() => onEliminar(espera.id)}
                      title="Eliminar reserva"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            Anterior
          </button>
          <span className="pagination-info">
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  )
}
