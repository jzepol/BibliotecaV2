import { Evento } from '@prisma/client'
import '@/styles/components/TalleresGrid.css'
import Image from 'next/image'

interface EventosGridProps {
  eventos?: Evento[]
  onEdit: (evento: Evento) => void
  onDelete: (id: number) => void
}

export default function EventosGrid({ eventos = [], onEdit, onDelete }: EventosGridProps) {
  // Función para truncar texto
  const truncate = (text: string, max: number) =>
    text.length > max ? text.slice(0, max) + '…' : text;

  return (
    <div className="grid-talleres">
      <h2>Listado de Eventos</h2>
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Miniatura</th>
              <th>Título</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {eventos.map((evento) => (
              <tr key={evento.id}>
                <td>
                  {evento.imagenUrl ? (
                    <Image src={evento.imagenUrl} alt={evento.titulo} className="taller-miniatura" width={48} height={48} />
                  ) : (
                    <div className="taller-miniatura" style={{background:'#eee',display:'flex',alignItems:'center',justifyContent:'center'}}>—</div>
                  )}
                </td>
                <td>{evento.titulo}</td>
                <td title={evento.descripcion || ''}>{truncate(evento.descripcion || '', 80)}</td>
                <td>{new Date(evento.fecha).toLocaleDateString()}</td>
                <td>{evento.estado.replace('_', ' ')}</td>
                <td>
                  <button className="btn-accion" onClick={() => onEdit(evento)}>Editar</button>
                  <button className="btn-accion eliminar" onClick={() => onDelete(evento.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
