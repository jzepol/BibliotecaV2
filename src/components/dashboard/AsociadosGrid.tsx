'use client'

import { useEffect, useState } from 'react'
import '@/styles/components/AsociadosGrid.css'
import PagosModal from './PagosModal'
import DetallesModal from './DetalleModal'

interface Asociado {
  id: number
  email: string
  apellido: string
  nombre: string
  dni: number
  telefono: string | null
  fechaNacimiento: string
  direccion: string
  categoria: string
  escuela?: string
  curso?: string
  comentario?: string
  fechaInscripcion: string
}

export default function AsociadosGrid() {
  const [asociados, setAsociados] = useState<Asociado[]>([])
  const [filtro, setFiltro] = useState('')
  const [paginaActual, setPaginaActual] = useState(0)
  const elementosPorPagina = 10

  const [asociadoParaPagos, setAsociadoParaPagos] = useState<Asociado | null>(null)
  const [asociadoSeleccionado, setAsociadoSeleccionado] = useState<Asociado | null>(null)
  const [filtroCategoria, setFiltroCategoria] = useState<'TODOS' | 'ACTIVO' | 'JUVENIL' | 'TALLERISTA' | 'CONTRIBUYENTE' | 'DE_BAJA'>('TODOS')

  useEffect(() => {
    fetch('/api/asociados/all')
      .then(res => res.json())
      .then(data => setAsociados(data))
  }, [])

  const filtrados = asociados.filter(a => {
    const busqueda = filtro.toLowerCase()
    const cumpleFiltroCategoria = filtroCategoria === 'TODOS' || a.categoria === filtroCategoria
    return (
      cumpleFiltroCategoria && (
        `${a.apellido} ${a.nombre}`.toLowerCase().includes(busqueda) ||
        a.dni.toString().includes(busqueda) ||
        a.telefono?.toString().includes(busqueda)
      )
    )
  })

  const totalPaginas = Math.ceil(filtrados.length / elementosPorPagina)

  const eliminarAsociado = async (id: number) => {
    const confirmar = confirm('¿Estás seguro de que quieres eliminar a este asociado?')
    if (!confirmar) return

    try {
      const res = await fetch(`/api/asociados/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        alert('Asociado eliminado correctamente ✅')
        fetch('/api/asociados/all') // Recargar la lista de asociados
          .then(res => res.json())
          .then(data => setAsociados(data))
      } else {
        const data = await res.json()
        alert(data.error || 'Error al eliminar el asociado ❌')
      }
    } catch (error) {
      console.error('Error al conectar con el servidor:', error)
      alert('Error al conectar con el servidor ❌')
    }
  }

  const cargarAsociados = () => {
    fetch('/api/asociados/all')
      .then(res => res.json())
      .then(data => setAsociados(data))
  }

  return (
    <div className="grid-container grid-asociados">
      <div className="grid-header">
        <h2 className="grid-title">Asociados</h2>
        <div className="grid-controls">
          <div className="grid-search">
            <input
              type="text"
              placeholder="Buscar por nombre, DNI o teléfono"
              value={filtro}
              onChange={e => {
                setFiltro(e.target.value)
                setPaginaActual(0)
              }}
            />
          </div>
          <div className="grid-filter">
            <select
              value={filtroCategoria}
              onChange={e => {
                setFiltroCategoria(e.target.value as 'TODOS' | 'ACTIVO' | 'JUVENIL' | 'TALLERISTA' | 'CONTRIBUYENTE' | 'DE_BAJA')
                setPaginaActual(0)
              }}
            >
              <option value="TODOS">Todas las categorías</option>
              <option value="ACTIVO">Activos</option>
              <option value="JUVENIL">Juveniles</option>
              <option value="TALLERISTA">Tallerista</option>
              <option value="CONTRIBUYENTE">Contribuyentes</option>
              <option value="DE_BAJA">De baja</option>
            </select>
          </div>
          <div className="grid-actions">
            <a href="/asociarse" className="btn btn-primary btn-agregar-socixs">Agregar socixs</a>
          </div>
        </div>
      </div>

      <div className="grid-body">
        <table className="table-modern">
          <thead>
            <tr>
              <th>Apellido</th>
              <th>Nombre</th>
              <th>DNI</th>
              <th>Teléfono</th>
              <th>Categoría</th>
              <th>Comentario</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados
              .slice(paginaActual * elementosPorPagina, (paginaActual + 1) * elementosPorPagina)
              .map((asociado) => (
                <tr key={asociado.id}>
                  <td>{asociado.apellido}</td>
                  <td>{asociado.nombre}</td>
                  <td>{asociado.dni}</td>
                  <td>{asociado.telefono || '-'}</td>
                  <td>
                    <span className={`category-pill ${asociado.categoria.toLowerCase().replace('_', '-')}`}>
                      {asociado.categoria}
                    </span>
                  </td>
                  <td>{asociado.comentario || '-'}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-action btn-action-primary"
                        onClick={() => setAsociadoSeleccionado(asociado)}
                      >
                        �️ Ver
                      </button>
                      <button
                        className="btn-action btn-action-success"
                        onClick={() => setAsociadoParaPagos(asociado)}
                      >
                        💰 Pagos
                      </button>
                      <button
                        className="btn-action btn-action-danger"
                        onClick={() => eliminarAsociado(asociado.id)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Mostrando {paginaActual * elementosPorPagina + 1} - {Math.min((paginaActual + 1) * elementosPorPagina, filtrados.length)} de {filtrados.length} asociados
        </div>
        <div className="pagination-controls">
          <button 
            className="pagination-btn" 
            onClick={() => setPaginaActual(prev => Math.max(prev - 1, 0))} 
            disabled={paginaActual === 0}
          >
            ←
          </button>
          
          {Array.from({ length: Math.min(5, totalPaginas) }, (_, i) => {
            let pageNum;
            if (totalPaginas <= 5) {
              pageNum = i;
            } else if (paginaActual < 2) {
              pageNum = i;
            } else if (paginaActual > totalPaginas - 3) {
              pageNum = totalPaginas - 5 + i;
            } else {
              pageNum = paginaActual - 2 + i;
            }
            
            return (
              <button
                key={pageNum}
                className={`pagination-btn ${paginaActual === pageNum ? 'active' : ''}`}
                onClick={() => setPaginaActual(pageNum)}
              >
                {pageNum + 1}
              </button>
            );
          })}
          
          <button 
            className="pagination-btn" 
            onClick={() => setPaginaActual(prev => Math.min(prev + 1, totalPaginas - 1))} 
            disabled={paginaActual >= totalPaginas - 1}
          >
            →
          </button>
        </div>
      </div>

      {asociadoSeleccionado && (
        <DetallesModal
          asociado={asociadoSeleccionado}
          onClose={() => setAsociadoSeleccionado(null)}
          onSave={() => {
            cargarAsociados();
            setAsociadoSeleccionado(null);
          }}
        />
      )}

      {asociadoParaPagos && (
        <PagosModal
          asociadoId={asociadoParaPagos.id}
          nombre={asociadoParaPagos.nombre}
          apellido={asociadoParaPagos.apellido}
          onClose={() => setAsociadoParaPagos(null)}
        />
      )}
    </div>
  )
}
