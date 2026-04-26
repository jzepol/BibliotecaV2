import { prisma } from '../../lib/prisma'
import { Categoria } from '@prisma/client'

export async function crearAsociado(data: {
  email: string
  apellido: string
  nombre: string
  dni: number
  telefono?: string | null
  fechaNacimiento: string
  direccion: string
  categoria: Categoria
  escuela?: string
  curso?: string
  comentario?: string
}) {
  return await prisma.asociado.create({
    data: {
      ...data,
      telefono: data.telefono,
      fechaNacimiento: new Date(data.fechaNacimiento),
    },
  })
}

export async function obtenerAsociados() {
  const asociados = await prisma.asociado.findMany({
    orderBy: { fechaInscripcion: 'desc' },
  })
  
  return asociados
}

export async function obtenerAsociadoPorId(id: number) {
  const asociado = await prisma.asociado.findUnique({
    where: { id },
  })
  
  if (!asociado) return null
  
  return asociado
}

export async function actualizarAsociado(id: number, data: {
  email?: string
  apellido?: string
  nombre?: string
  dni?: number
  telefono?: string | null
  fechaNacimiento?: string
  direccion?: string
  categoria?: Categoria
  escuela?: string
  curso?: string
  comentario?: string
}) {
  const asociadoActualizado = await prisma.asociado.update({
    where: { id },
    data: {
      ...data,
      telefono: data.telefono,
      fechaNacimiento: data.fechaNacimiento ? new Date(data.fechaNacimiento) : undefined,
    },
  })
  
  return asociadoActualizado
}

export async function eliminarAsociado(id: number) {
  await prisma.asociado.delete({
    where: { id },
  })
}
