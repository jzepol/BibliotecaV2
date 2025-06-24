'use client'

import { Taller } from '@prisma/client'
import '@/styles/components/TalleresGrid.css'
import Image from 'next/image'

interface Props {
  talleres: Taller[]
  onDelete: (id: number) => void
}

export default function TalleresGrid({ talleres, onDelete }: Props) {
  // Función para truncar texto
  const truncate = (text: string, max: number) =>
    text.length > max ? text.slice(0, max) + '…' : text;

  return (
    <div className="grid-talleres">
      <h2>Listado de Talleres</h2>
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Miniatura</th>
              <th>Título</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Facilitador</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {talleres.map((t) => (
              <tr key={t.id}>
                <td>
                  {t.imagenUrl ? (
                    <Image src={t.imagenUrl} alt={t.titulo} className="taller-miniatura" width={48} height={48} />
                  ) : (
                    <div className="taller-miniatura" style={{background:'#eee',display:'flex',alignItems:'center',justifyContent:'center'}}>—</div>
                  )}
                </td>
                <td>{t.titulo}</td>
                <td title={t.descripcion || ''}>{truncate(t.descripcion || '', 80)}</td>
                <td>{new Date(t.fecha).toLocaleDateString()}</td>
                <td>{t.hora}</td>
                <td>{t.facilitador}</td>
                <td>
                  <button className="btn-accion eliminar" onClick={() => onDelete(t.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
