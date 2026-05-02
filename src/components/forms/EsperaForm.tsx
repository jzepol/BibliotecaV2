'use client'

import { useState, useEffect } from 'react'
import { useToastContext } from '@/context/ToastContext'
import '@/styles/PrestamosForm.css'

interface Asociado {
  id: number
  apellido: string
  nombre: string
  email: string
}

interface Libro {
  id: number
  titulo: string
  autor?: string | null
  ISBN?: string | null
}

interface Props {
  onClose: () => void
  onSave: () => void
}

export default function EsperaForm({ onClose, onSave }: Props) {
  const [asociados, setAsociados] = useState<Asociado[]>([])
  const [libros, setLibros] = useState<Libro[]>([])
  const [asociadoId, setAsociadoId] = useState('')
  const [libroId, setLibroId] = useState('')
  const [comentario, setComentario] = useState('')
  const [loading, setLoading] = useState(false)
  const [filtroAsociado, setFiltroAsociado] = useState('')
  const [filtroLibro, setFiltroLibro] = useState('')
  const { showError, showSuccess } = useToastContext()

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const resAsociados = await fetch('/api/asociados/all')
        if (resAsociados.ok) {
          const dataAsociados = await resAsociados.json()
          setAsociados(dataAsociados)
        }

        const resLibros = await fetch('/api/catalogo')
        if (resLibros.ok) {
          const dataLibros = await resLibros.json()
          setLibros(dataLibros)
        }
      } catch (error) {
        console.error('Error al cargar datos:', error)
      }
    }

    cargarDatos()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return

    if (!asociadoId || !libroId) {
      showError('Campos requeridos', 'Debe seleccionar un asociado y un libro')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/esperas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          asociadoId: Number(asociadoId),
          libroId: Number(libroId),
          comentario
        }),
      })

      const data = await res.json()

      if (res.ok) {
        showSuccess('Reserva creada', 'El libro ha sido agregado a la lista de espera')
        setAsociadoId('')
        setLibroId('')
        setComentario('')
        setFiltroAsociado('')
        setFiltroLibro('')
        onSave()
        onClose()
      } else {
        showError('Error al crear reserva', data.error || 'No se pudo crear la reserva')
      }
    } catch (error) {
      console.error('Error:', error)
      showError('Error de conexión', 'No se pudo conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  const asociadosFiltrados = asociados.filter(a =>
    `${a.apellido} ${a.nombre}`.toLowerCase().includes(filtroAsociado.toLowerCase())
  )

  const librosFiltrados = libros.filter(l => {
    const filtroLower = filtroLibro.toLowerCase()
    return (
      l.titulo.toLowerCase().includes(filtroLower) ||
      (l.ISBN && l.ISBN.toLowerCase().includes(filtroLower))
    )
  })

  return (
    <div className="prestamo-form-overlay">
      <form onSubmit={handleSubmit} className="prestamo-form">
        <h3>Nueva Reserva</h3>

        <input
          type="text"
          placeholder="Buscar asociado por nombre o apellido"
          value={
            asociadoId
              ? asociados.find(a => a.id === Number(asociadoId))?.apellido + ', ' +
                asociados.find(a => a.id === Number(asociadoId))?.nombre
              : filtroAsociado
          }
          onChange={(e) => {
            setFiltroAsociado(e.target.value)
            setAsociadoId('')
          }}
        />
        <ul className="busqueda-lista">
          {filtroAsociado &&
            asociadosFiltrados.slice(0, 5).map(a => (
              <li key={a.id} onClick={() => {
                setAsociadoId(a.id.toString())
                setFiltroAsociado('')
              }}>
                {a.apellido}, {a.nombre}
              </li>
            ))}
        </ul>

        <input
          type="text"
          placeholder="Buscar libro por título o ISBN"
          value={
            libroId
              ? libros.find(l => l.id === Number(libroId))?.titulo +
                (libros.find(l => l.id === Number(libroId))?.autor
                  ? ` (${libros.find(l => l.id === Number(libroId))?.autor})`
                  : '') +
                (libros.find(l => l.id === Number(libroId))?.ISBN
                  ? ` (ISBN: ${libros.find(l => l.id === Number(libroId))?.ISBN})`
                  : '')
              : filtroLibro
          }
          onChange={(e) => {
            setFiltroLibro(e.target.value)
            setLibroId('')
          }}
        />
        <ul className="busqueda-lista">
          {filtroLibro &&
            librosFiltrados.slice(0, 5).map(l => (
              <li key={l.id} onClick={() => {
                setLibroId(l.id.toString())
                setFiltroLibro('')
              }}>
                {l.titulo}{l.autor ? ` (${l.autor})` : ''}{l.ISBN ? ` (ISBN: ${l.ISBN})` : ''}
              </li>
            ))}
        </ul>

        <textarea
          placeholder="Comentario (opcional)"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          rows={3}
        />

        <div className="form-actions">
          <button type="button" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" disabled={loading}>
            {loading ? 'Creando...' : 'Crear Reserva'}
          </button>
        </div>
      </form>
    </div>
  )
}
