import { NextResponse, NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { libroUpdateSchema } from '../../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await prisma.libro.delete({
      where: { id: idResult.id },
    })

    return NextResponse.json({ message: 'Eliminado correctamente' })
  } catch (error) {
    console.error('Error al eliminar el libro:', error)
    return NextResponse.json({ error: 'Error al eliminar el libro' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  const parsed = await parseJsonBody(req, libroUpdateSchema)
  if (!parsed.ok) return parsed.response

  try {
    const libro = await prisma.libro.update({
      where: { id: idResult.id },
      data: parsed.data,
    })

    return NextResponse.json(libro)
  } catch (error) {
    console.error('Error al actualizar el libro:', error)
    return NextResponse.json({ error: 'Error al actualizar el libro' }, { status: 500 })
  }
}
