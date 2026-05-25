import { NextResponse } from 'next/server'
import { crearEvento } from '@/services/eventos'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { eventoSchema } from '../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, eventoSchema)
    if (!parsed.ok) return parsed.response

    const { titulo, descripcion, fecha, estado, imagenUrl } = parsed.data
    const evento = await crearEvento(
      titulo,
      descripcion,
      fecha.toISOString(),
      estado,
      imagenUrl
    )
    return NextResponse.json(evento)
  } catch (error) {
    console.error('Error al crear evento:', error)
    return NextResponse.json({ error: 'Error al crear el evento' }, { status: 500 })
  }
}
