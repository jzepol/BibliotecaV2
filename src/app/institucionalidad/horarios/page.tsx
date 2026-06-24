'use client'

import '@/styles/HorariosPage.css'

export default function HorariosPage() {
  return (
    <div className="horarios-container">
      <h1>Horarios de Atención de Invierno</h1>

      <div className="horario-bloque">
        <h2>Mañana</h2>
        <p>Lunes</p>
        <p>09:00 a 12:00 hs</p>
      </div>

      <div className="horario-bloque">
        <h2>Mañana</h2>
        <p>Viernes</p>
        <p>10:00 a 13:00 hs</p>
      </div>

      <div className="horario-bloque">
        <h2>Tarde</h2>
        <p>Lunes y Viernes</p>
        <p>17:00 a 20:00 hs</p>
      </div>

      <div className="horario-bloque">
        <h2>Tarde</h2>
        <p>Martes y Miércoles</p>
        <p>16:00 a 19:00 hs</p>
      </div>

      <div className="horario-bloque">
        <h2>Tarde</h2>
        <p>Sábado</p>
        <p>14:30 a 17:30 hs</p>
      </div>
    </div>
  )
}
