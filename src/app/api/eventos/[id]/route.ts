import { NextResponse, NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { eventoSchema } from '../../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await prisma.evento.delete({
      where: { id: idResult.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error al eliminar el evento:', error)
    return NextResponse.json({ error: 'Error al eliminar el evento' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(req, eventoSchema)
  if (!parsed.ok) return parsed.response

  const { titulo, descripcion, fecha, estado, imagenUrl } = parsed.data

  try {
    const evento = await prisma.evento.update({
      where: { id: idResult.id },
      data: {
        titulo,
        descripcion,
        fecha,
        estado,
        imagenUrl,
      },
    })

    return NextResponse.json(evento)
  } catch (error) {
    console.error('Error al editar evento:', error)
    return NextResponse.json({ error: 'Error al editar el evento' }, { status: 500 })
  }
}
