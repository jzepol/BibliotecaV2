import { NextResponse } from 'next/server'
import { crearAsociado } from '@/services/asociados'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { crearAsociadoSchema } from '../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, crearAsociadoSchema)
    if (!parsed.ok) return parsed.response

    const { fechaNacimiento, escuela, curso, comentario, telefono, ...rest } = parsed.data
    const nuevoAsociado = await crearAsociado({
      ...rest,
      fechaNacimiento: fechaNacimiento.toISOString(),
      escuela: escuela ?? undefined,
      curso: curso ?? undefined,
      comentario: comentario ?? undefined,
      telefono: telefono ?? undefined,
    })
    return NextResponse.json(nuevoAsociado, { status: 201 })
  } catch (error) {
    console.error('Error al crear asociado:', error)
    return NextResponse.json({ error: 'Error al procesar el formulario' }, { status: 500 })
  }
}
