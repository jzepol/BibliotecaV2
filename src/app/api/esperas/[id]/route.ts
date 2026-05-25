import { NextResponse, NextRequest } from 'next/server'
import { actualizarEstadoEspera, eliminarEspera, obtenerEsperaPorId } from '@/services/esperas'
import { parseJsonBody, parseRouteId } from '../../../../../lib/validation/helpers'
import { updateEsperaEstadoSchema } from '../../../../../lib/validation/schemas'

export async function PUT(request: NextRequest) {
  const idResult = parseRouteId(new URL(request.url))
  if (!idResult.ok) return idResult.response

  const body = await parseJsonBody(request, updateEsperaEstadoSchema)
  if (!body.ok) return body.response

  try {
    const esperaActualizada = await actualizarEstadoEspera(idResult.id, body.data.estado)
    return NextResponse.json(esperaActualizada)
  } catch (err) {
    console.error('Error actualizando espera:', err)
    const mensaje = err instanceof Error ? err.message : 'No se pudo actualizar la reserva'
    const esErrorCliente =
      mensaje.includes('no encontrada') ||
      mensaje.includes('ya está prestado') ||
      mensaje.includes('vencidos') ||
      mensaje.includes('Solo se pueden')
    return NextResponse.json(
      { error: mensaje },
      { status: esErrorCliente ? 400 : 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const idResult = parseRouteId(new URL(request.url))
  if (!idResult.ok) return idResult.response

  try {
    await eliminarEspera(idResult.id)
    return NextResponse.json({ mensaje: 'Reserva eliminada correctamente' })
  } catch (err) {
    console.error('Error eliminando espera:', err)
    return NextResponse.json({ error: 'No se pudo eliminar la reserva' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const idResult = parseRouteId(new URL(request.url))
  if (!idResult.ok) return idResult.response

  try {
    const espera = await obtenerEsperaPorId(idResult.id)
    if (!espera) {
      return NextResponse.json({ error: 'Reserva no encontrada' }, { status: 404 })
    }
    return NextResponse.json(espera)
  } catch (err) {
    console.error('Error obteniendo espera:', err)
    return NextResponse.json({ error: 'No se pudo obtener la reserva' }, { status: 500 })
  }
}
