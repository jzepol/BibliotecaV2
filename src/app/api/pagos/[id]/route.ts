import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { updatePagoSchema } from '../../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function PUT(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(req, updatePagoSchema)
  if (!parsed.ok) return parsed.response

  const { mes, año, estado, comentario, comprobanteUrl } = parsed.data

  try {
    const pagoActualizado = await prisma.pago.update({
      where: { id: idResult.id },
      data: {
        mes,
        año,
        estado,
        comentario: comentario || '',
        comprobanteUrl: comprobanteUrl || null,
      },
    })

    return NextResponse.json(pagoActualizado)
  } catch (error) {
    console.error('Error al actualizar pago:', error)
    return NextResponse.json({ error: 'No se pudo actualizar el pago' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await prisma.pago.delete({
      where: { id: idResult.id },
    })

    return NextResponse.json({ mensaje: 'Pago eliminado correctamente' })
  } catch (error) {
    console.error('Error al eliminar pago:', error)
    return NextResponse.json({ error: 'No se pudo eliminar el pago' }, { status: 500 })
  }
}
