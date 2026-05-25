import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { libroCreateSchema } from '../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, libroCreateSchema)
    if (!parsed.ok) return parsed.response

    const ultimo = await prisma.libro.findFirst({
      orderBy: { st: 'desc' },
      where: { st: { not: null } },
    })

    const nuevoSt = (ultimo?.st || 7212) + 1

    const libro = await prisma.libro.create({
      data: {
        ...parsed.data,
        st: parsed.data.st ?? nuevoSt,
      },
    })

    return NextResponse.json(libro)
  } catch (error) {
    console.error('Error al crear libro:', error)
    return NextResponse.json({ error: 'Error al crear el libro' }, { status: 500 })
  }
}

export async function GET() {
  const libros = await prisma.libro.findMany({ orderBy: { id: 'desc' } })
  return NextResponse.json(libros)
}
