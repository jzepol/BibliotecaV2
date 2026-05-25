'use client'

import { useState, useCallback, useEffect } from 'react'
import { useToastContext } from '@/context/ToastContext'
import EsperasGrid from '@/components/dashboard/EsperasGrid'
import EsperaForm from '@/components/forms/EsperaForm'
import '@/styles/components/EsperasPage.css'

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

export default function EsperasPage() {
  const [esperas, setEsperas] = useState<Espera[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const { showError, showSuccess } = useToastContext()

  const cargarEsperas = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/esperas')
      
      if (res.ok) {
        const data = await res.json()
        setEsperas(data)
      } else {
        const errorText = await res.text()
        console.error('Error al cargar esperas:', errorText)
        showError('Error al cargar', 'No se pudieron cargar las reservas')
      }
    } catch (error) {
      console.error('Error al cargar esperas:', error)
      showError('Error al cargar', 'No se pudieron cargar las reservas')
    } finally {
      setLoading(false)
    }
  }, [showError])

  useEffect(() => {
    cargarEsperas()
  }, [cargarEsperas])

  const handleActualizarEstado = async (id: number, estado: 'ACTIVA' | 'CANCELADA' | 'COMPLETADA') => {
    if (estado === 'CANCELADA' && !confirm('¿Cancelar esta reserva?')) {
      return
    }
    if (
      estado === 'COMPLETADA' &&
      !confirm('¿Marcar como completada? Se registrará un préstamo activo para el socio con este libro.')
    ) {
      return
    }

    try {
      const res = await fetch(`/api/esperas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado }),
      })
      const data = await res.json()

      if (!res.ok) {
        showError('Error al actualizar', data.error || 'No se pudo actualizar el estado de la reserva')
        return
      }

      await cargarEsperas()

      const mensaje =
        estado === 'CANCELADA'
          ? 'Reserva cancelada correctamente'
          : estado === 'COMPLETADA'
            ? 'Reserva completada y préstamo registrado'
            : 'Reserva actualizada'

      showSuccess('Estado actualizado', mensaje)
    } catch (error) {
      console.error('Error al actualizar estado:', error)
      showError('Error al actualizar', 'No se pudo conectar con el servidor')
    }
  }

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta reserva?')) {
      return
    }

    try {
      const res = await fetch(`/api/esperas/${id}`, { method: 'DELETE' })
      const data = await res.json()

      if (!res.ok) {
        showError('Error al eliminar', data.error || 'No se pudo eliminar la reserva')
        return
      }

      await cargarEsperas()
      showSuccess('Reserva eliminada', 'La reserva ha sido eliminada correctamente')
    } catch (error) {
      console.error('Error al eliminar espera:', error)
      showError('Error al eliminar', 'No se pudo conectar con el servidor')
    }
  }

  const handleNuevaEspera = () => {
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando reservas...</p>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Gestión de Esperas</h1>
        <p className="dashboard-description">
          Administra las reservas de libros de los socios. Las esperas no afectan los préstamos activos.
        </p>
        <button color='green'
          className="btn-nueva-espera"
          onClick={handleNuevaEspera}
        >
          Nueva Reserva
        </button>
      </div>

      <EsperasGrid
        esperas={esperas}
        onActualizarEstado={handleActualizarEstado}
        onEliminar={handleEliminar}
      />

      {showForm && (
        <EsperaForm
          onClose={handleCloseForm}
          onSave={cargarEsperas}
        />
      )}
    </div>
  )
}
