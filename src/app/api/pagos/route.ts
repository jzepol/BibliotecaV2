import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { crearPagoSchema } from '../../../../lib/validation/schemas'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {
  try {
    const parsed = await parseJsonBody(req, crearPagoSchema)
    if (!parsed.ok) return parsed.response

    const { asociadoId, mes, año, estado, comentario, comprobanteUrl } = parsed.data

    const existente = await prisma.pago.findFirst({
      where: { asociadoId, mes, año },
    })

    if (existente) {
      const actualizado = await prisma.pago.update({
        where: { id: existente.id },
        data: {
          estado,
          comentario: comentario ?? '',
          comprobanteUrl: comprobanteUrl || null,
        },
      })
      return NextResponse.json(actualizado)
    }

    const nuevoPago = await prisma.pago.create({
      data: {
        asociadoId,
        mes,
        año,
        estado,
        comentario: comentario ?? '',
        comprobanteUrl: comprobanteUrl || null,
      },
    })

    return NextResponse.json(nuevoPago)
  } catch (error) {
    console.error('Error al registrar pago:', error)
    return NextResponse.json({ error: 'No se pudo registrar el pago' }, { status: 500 })
  }
}
