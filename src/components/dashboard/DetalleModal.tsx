'use client'

import { useState } from 'react'

interface DetallesModalProps {
  asociado: {
    id: number
    nombre: string
    apellido: string
    dni: number
    telefono: string | null
    email: string
    direccion: string
    fechaNacimiento: string
    fechaInscripcion: string
    categoria: string
    escuela?: string
    curso?: string
    comentario?: string
  }
  onClose: () => void
  onSave?: () => void
}

export default function DetallesModal({ 
  asociado, 
  onClose, 
  onSave 
}: DetallesModalProps) {

  const [datos, setDatos] = useState({ ...asociado })

 
  const handleChange = (campo: keyof typeof datos, valor: string) => {
    setDatos(prev => ({
      ...prev,
      [campo]: campo === 'dni' 
        ? (valor ? parseInt(valor, 10) : 0) 
        : valor
    }))
  }

  const handleGuardar = async () => {
    const res = await fetch(`/api/asociados/${datos.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })

    if (res.ok) {
      alert('✅ Datos actualizados correctamente')
      onSave?.()    
      onClose()
    } else {
      const error = await res.text()
      console.error(error)
      alert('❌ Error al actualizar datos')
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal detalle-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Detalles del Asociado</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="modal-form">
            <div className="form-group">
              <label className="form-label">Nombre:</label>
              <input 
                className="form-input"
                value={datos.nombre || ''} 
                onChange={e => handleChange('nombre', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Apellido:</label>
              <input 
                className="form-input"
                value={datos.apellido || ''} 
                onChange={e => handleChange('apellido', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">DNI:</label>
              <input 
                type="number" 
                className="form-input"
                value={datos.dni || ''} 
                onChange={e => handleChange('dni', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email:</label>
              <input 
                type="email" 
                className="form-input"
                value={datos.email || ''} 
                onChange={e => handleChange('email', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono:</label>
              <input 
                className="form-input"
                value={datos.telefono || ''} 
                onChange={e => handleChange('telefono', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Dirección:</label>
              <input 
                className="form-input"
                value={datos.direccion || ''} 
                onChange={e => handleChange('direccion', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Fecha de Nacimiento:</label>
              <input 
                type="date" 
                className="form-input"
                value={datos.fechaNacimiento ? datos.fechaNacimiento.split('T')[0] : ''} 
                onChange={e => handleChange('fechaNacimiento', e.target.value)} 
              />
            </div>

            {/* Fecha de Inscripción normalmente NO se debería editar, pero la dejé como estaba */}
            <div className="form-group">
              <label className="form-label">Fecha de Inscripción:</label>
              <input 
                type="date" 
                className="form-input"
                value={datos.fechaInscripcion ? datos.fechaInscripcion.split('T')[0] : ''} 
                onChange={e => handleChange('fechaInscripcion', e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Categoría:</label>
              <select 
                className="form-select"
                value={datos.categoria} 
                onChange={e => handleChange('categoria', e.target.value)}
              >
                <option value="ACTIVO">Activo</option>
                <option value="JUVENIL">Juvenil</option>
                <option value="TALLERISTA">Tallerista</option>
                <option value="CONTRIBUYENTE">Contribuyente</option>
                <option value="DE_BAJA">De baja</option>
              </select>
            </div>

            {datos.categoria === 'JUVENIL' && (
              <>
                <div className="form-group">
                  <label className="form-label">Escuela:</label>
                  <input 
                    className="form-input"
                    value={datos.escuela || ''} 
                    onChange={e => handleChange('escuela', e.target.value)} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Curso:</label>
                  <input 
                    className="form-input"
                    value={datos.curso || ''} 
                    onChange={e => handleChange('curso', e.target.value)} 
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Comentario:</label>
              <textarea 
                className="form-textarea"
                value={datos.comentario || ''} 
                onChange={e => handleChange('comentario', e.target.value)} 
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn btn-primary" onClick={handleGuardar}>
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  )
}