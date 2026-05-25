import { NextResponse } from 'next/server'
import { crearTaller } from '@/services/talleres'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { tallerSchema } from '../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, tallerSchema)
    if (!parsed.ok) return parsed.response

    const { fecha, ...rest } = parsed.data
    const nuevoTaller = await crearTaller({
      ...rest,
      fecha: fecha.toISOString(),
    })
    return NextResponse.json(nuevoTaller)
  } catch (error) {
    console.error('Error al crear taller:', error)
    return NextResponse.json({ error: 'Error al crear el taller' }, { status: 500 })
  }
}
