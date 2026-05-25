import { NextResponse, NextRequest } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { updateAsociadoSchema } from '../../../../../lib/validation/schemas'

export async function PUT(request: NextRequest) {
  const idResult = parseRouteId(new URL(request.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(request, updateAsociadoSchema)
  if (!parsed.ok) return parsed.response

  const { fechaNacimiento, ...data } = parsed.data

  try {
    const asociadoActualizado = await prisma.asociado.update({
      where: { id: idResult.id },
      data: {
        ...data,
        ...(fechaNacimiento ? { fechaNacimiento: new Date(fechaNacimiento) } : {}),
      },
    })

    return NextResponse.json(asociadoActualizado)
  } catch (err) {
    console.error('Error actualizando asociado:', err)
    return NextResponse.json({ error: 'No se pudo actualizar el asociado' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const idResult = parseRouteId(new URL(request.url))
  if (!idResult.ok) return idResult.response

  try {
    await prisma.asociado.delete({
      where: { id: idResult.id },
    })

    return NextResponse.json({ mensaje: 'Asociado eliminado correctamente' })
  } catch (err) {
    console.error('Error eliminando asociado:', err)
    return NextResponse.json({ error: 'No se pudo eliminar el asociado' }, { status: 500 })
  }
}
