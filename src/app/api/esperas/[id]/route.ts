import { NextResponse, NextRequest } from 'next/server'
import { actualizarEstadoEspera, eliminarEspera, obtenerEsperaPorId } from '@/services/esperas'

export async function PUT(request: NextRequest) {
  const url = new URL(request.url)
  const id = Number(url.pathname.split('/').pop())

  if (isNaN(id)) {
    return NextResponse.json({ error: 'ID no proporcionado o inválido' }, { status: 400 })
  }

  const data = await request.json()

  try {
    const esperaActualizada = await actualizarEstadoEspera(id, data.estado as 'ACTIVA' | 'CANCELADA' | 'COMPLETADA')
    return NextResponse.json(esperaActualizada)
  } catch (err) {
    console.error('Error actualizando espera:', err)
    return NextResponse.json(
      { error: 'No se pudo actualizar la reserva' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const url = new URL(request.url)
  const id = Number(url.pathname.split('/').pop())

  if (isNaN(id)) {
    return NextResponse.json({ error: 'ID no proporcionado o inválido' }, { status: 400 })
  }

  try {
    await eliminarEspera(id)
    return NextResponse.json({ mensaje: 'Reserva eliminada correctamente' })
  } catch (err) {
    console.error('Error eliminando espera:', err)
    return NextResponse.json(
      { error: 'No se pudo eliminar la reserva' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url)
  const id = Number(url.pathname.split('/').pop())

  if (isNaN(id)) {
    return NextResponse.json({ error: 'ID no proporcionado o inválido' }, { status: 400 })
  }

  try {
    const espera = await obtenerEsperaPorId(id)
    if (!espera) {
      return NextResponse.json({ error: 'Reserva no encontrada' }, { status: 404 })
    }
    return NextResponse.json(espera)
  } catch (err) {
    console.error('Error obteniendo espera:', err)
    return NextResponse.json(
      { error: 'No se pudo obtener la reserva' },
      { status: 500 }
    )
  }
}
