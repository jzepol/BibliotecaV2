import { NextResponse, NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { noticiaSchema } from '../../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function PUT(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(req, noticiaSchema)
  if (!parsed.ok) return parsed.response

  const { titulo, contenido, imagenUrl } = parsed.data

  try {
    const noticia = await prisma.noticia.update({
      where: { id: idResult.id },
      data: {
        titulo,
        contenido,
        imagenUrl,
      },
    })

    return NextResponse.json(noticia)
  } catch (error) {
    console.error('Error al actualizar noticia:', error)
    return NextResponse.json({ error: 'Error al actualizar la noticia' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await prisma.noticia.delete({ where: { id: idResult.id } })
    return NextResponse.json({ mensaje: 'Noticia eliminada correctamente' })
  } catch (error) {
    console.error('Error al eliminar noticia:', error)
    return NextResponse.json({ error: 'No se pudo eliminar la noticia' }, { status: 500 })
  }
}
