import { NextRequest, NextResponse } from 'next/server'
import { obtenerPrestamoPorId, eliminarPrestamo } from '@/services/prestamos'
import { PrismaClient, EstadoPrestamo } from '@prisma/client'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { patchPrestamoSchema } from '../../../../../lib/validation/schemas'

const prisma = new PrismaClient()

function convertirBigInt<T>(data: T): T {
  if (data === null || data === undefined) {
    return data
  }

  if (typeof data === 'bigint') {
    return data.toString() as unknown as T
  }

  if (Array.isArray(data)) {
    return data.map(convertirBigInt) as unknown as T
  }

  if (typeof data === 'object') {
    const result = {} as Record<string, unknown>
    for (const key in data) {
      result[key] = convertirBigInt((data as Record<string, unknown>)[key])
    }
    return result as unknown as T
  }

  return data
}

export async function GET(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    const prestamo = await obtenerPrestamoPorId(idResult.id)

    if (!prestamo) {
      return NextResponse.json({ error: 'Préstamo no encontrado' }, { status: 404 })
    }

    return NextResponse.json(prestamo)
  } catch (error) {
    console.error('Error al obtener préstamo:', error)
    return NextResponse.json({ error: 'Error al obtener el préstamo' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    await eliminarPrestamo(idResult.id)
    return NextResponse.json({ message: 'Préstamo eliminado correctamente' })
  } catch (error) {
    console.error('Error al eliminar préstamo:', error)
    return NextResponse.json({ error: 'Error al eliminar el préstamo' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const idResult = parseRouteId(new URL(req.url))
  if (!idResult.ok) return idResult.response

  try {
    const parsed = await parseJsonBody(req, patchPrestamoSchema)
    if (!parsed.ok) return parsed.response

    if ('accion' in parsed.data && parsed.data.accion === 'RENOVAR') {
      const prestamo = await prisma.prestamo.findUnique({ where: { id: idResult.id } })
      if (!prestamo) {
        return NextResponse.json({ error: 'Préstamo no encontrado' }, { status: 404 })
      }
      const nuevaFechaFin = new Date(prestamo.fechaFin || new Date())
      nuevaFechaFin.setDate(nuevaFechaFin.getDate() + 30)
      const renovado = await prisma.prestamo.update({
        where: { id: idResult.id },
        data: {
          fechaFin: nuevaFechaFin,
          estado: 'ACTIVO',
        },
        include: {
          asociado: true,
          libro: true,
        },
      })
      return NextResponse.json(convertirBigInt(renovado))
    }

    if (!('estado' in parsed.data)) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
    }

    const prestamo = await prisma.prestamo.update({
      where: { id: idResult.id },
      data: { estado: parsed.data.estado },
      include: {
        asociado: true,
        libro: true,
      },
    })

    if (prestamo.estado === EstadoPrestamo.DEVUELTO) {
      await prisma.historialPrestamo.create({
        data: {
          asociadoId: prestamo.asociadoId,
          libroId: prestamo.libroId,
          fechaInicio: prestamo.fechaInicio,
          fechaFin: prestamo.fechaFin || new Date(),
          estadoFinal: EstadoPrestamo.DEVUELTO,
        },
      })
    }

    return NextResponse.json(convertirBigInt(prestamo))
  } catch (error) {
    console.error('Error al actualizar préstamo:', error)
    return NextResponse.json({ error: 'Error al actualizar el préstamo' }, { status: 500 })
  }
}
