import { NextRequest, NextResponse } from 'next/server'
import { actualizarTaller, eliminarTaller } from '@/services/talleres'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { tallerSchema } from '../../../../../lib/validation/schemas'

export async function PUT(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(req, tallerSchema)
  if (!parsed.ok) return parsed.response

  try {
    const { fecha, ...rest } = parsed.data
    const actualizado = await actualizarTaller(idResult.id, {
      ...rest,
      fecha: fecha.toISOString(),
    })
    return NextResponse.json(actualizado)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'No se pudo actualizar el taller' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await eliminarTaller(idResult.id)
    return NextResponse.json({ mensaje: 'Taller eliminado' })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'No se pudo eliminar el taller' }, { status: 500 })
  }
}
