import { NextResponse } from 'next/server'
import { crearNoticia } from '@/services/noticias'
import { parseJsonBody } from '../../../../lib/validation/helpers'
import { noticiaSchema } from '../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, noticiaSchema)
    if (!parsed.ok) return parsed.response

    const { titulo, contenido, imagenUrl } = parsed.data
    const noticia = await crearNoticia(titulo, contenido, imagenUrl)
    return NextResponse.json(noticia)
  } catch (error) {
    console.error('Error al crear noticia:', error)
    return NextResponse.json({ error: 'Error al crear la noticia' }, { status: 500 })
  }
}
