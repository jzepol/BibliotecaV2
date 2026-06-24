'use client'

import { useState } from 'react'
import '@/styles/HorarioDesplegable.css'

export default function HorarioDesplegable() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="horario-container">
      <button
        className="horario-toggle"
        onClick={() => setVisible(!visible)}
      >
        {Array.from("Horarios").map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </button>
      {visible && (
        <div className="horario-panel">
          <h3>🕒 Horarios de Atención</h3>
          <p><strong>Mañana</strong>:<br />Lunes<br />09:00 a 12:00 hs</p>
          <p><strong>Mañana</strong>:<br />Viernes<br />10:00 a 13:00 hs</p>
          <p><strong>Tarde</strong>:<br />Lunes y Viernes<br />17:00 a 20:00 hs</p>
          <p><strong>Tarde</strong>:<br />Martes y Miércoles<br />16:00 a 19:00 hs</p>
          <p><strong>Tarde</strong>:<br />Sábado<br />14:30 a 17:00 hs</p>
        </div>
      )}
    </div>
  )
}
