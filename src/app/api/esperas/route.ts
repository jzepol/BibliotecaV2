import { NextResponse } from 'next/server'
import { crearEspera, obtenerEsperas } from '@/services/esperas'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { crearEsperaSchema } from '../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, crearEsperaSchema)
    if (!parsed.ok) return parsed.response

    const { comentario, ...rest } = parsed.data
    const nuevaEspera = await crearEspera({
      ...rest,
      comentario: comentario ?? undefined,
    })
    return NextResponse.json(nuevaEspera, { status: 201 })
  } catch (error: unknown) {
    console.error('Error al crear espera:', error)

    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'

    if (errorMessage === 'Este libro ya está prestado actualmente') {
      return NextResponse.json(
        { error: 'Este libro ya está prestado actualmente. No se puede agregar a la lista de espera.' },
        { status: 400 }
      )
    }

    if (errorMessage === 'Este libro ya está en lista de espera') {
      return NextResponse.json(
        { error: 'Este libro ya está en la lista de espera.' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Error al crear la reserva. Por favor, intenta nuevamente.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const esperas = await obtenerEsperas()
    return NextResponse.json(esperas)
  } catch (error) {
    console.error('Error al obtener esperas:', error)
    return NextResponse.json({ error: 'Error al obtener las reservas' }, { status: 500 })
  }
}
