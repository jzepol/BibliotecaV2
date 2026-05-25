import { z } from 'zod'
import {
  Categoria,
  EstadoEspera,
  EstadoEvento,
  EstadoPago,
  EstadoPrestamo,
  Mes,
} from '@prisma/client'

export const idParamSchema = z.coerce.number().int().positive('ID inválido')

export const emailSchema = z
  .string({ error: 'Email obligatorio' })
  .trim()
  .toLowerCase()
  .email('Email inválido')

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string({ error: 'Contraseña obligatoria' })
    .min(4, 'La contraseña debe tener al menos 4 caracteres'),
})

export const registerSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  rol: z.string().trim().optional(),
})

export const dniSchema = z.coerce
  .number({ error: 'DNI inválido' })
  .int('DNI inválido')
  .min(1_000_000, 'DNI inválido')
  .max(99_999_999, 'DNI inválido')

const optionalString = z.string().trim().optional().nullable()

const asociadoFieldsSchema = z.object({
  email: emailSchema,
  apellido: z.string().trim().min(1, 'Apellido obligatorio'),
  nombre: z.string().trim().min(1, 'Nombre obligatorio'),
  dni: dniSchema,
  fechaNacimiento: z.coerce.date({ error: 'Fecha de nacimiento inválida' }),
  direccion: z.string().trim().min(1, 'Dirección obligatoria'),
  categoria: z.enum(Categoria, { error: 'Categoría inválida' }),
  escuela: optionalString,
  curso: optionalString,
  comentario: optionalString,
  telefono: optionalString,
})

function validarAsociadoJuvenil(
  data: { categoria: Categoria; escuela?: string | null; curso?: string | null },
  ctx: z.RefinementCtx
) {
  if (data.categoria === Categoria.JUVENIL) {
    if (!data.escuela?.trim()) {
      ctx.addIssue({
        code: 'custom',
        message: 'Escuela obligatoria para categoría juvenil',
        path: ['escuela'],
      })
    }
    if (!data.curso?.trim()) {
      ctx.addIssue({
        code: 'custom',
        message: 'Curso obligatorio para categoría juvenil',
        path: ['curso'],
      })
    }
  }
}

export const crearAsociadoSchema = asociadoFieldsSchema.superRefine(validarAsociadoJuvenil)

export const updateAsociadoSchema = asociadoFieldsSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.categoria === Categoria.JUVENIL) {
      validarAsociadoJuvenil(
        {
          categoria: data.categoria,
          escuela: data.escuela,
          curso: data.curso,
        },
        ctx
      )
    }
  })

export const crearEsperaSchema = z.object({
  asociadoId: z.coerce.number().int().positive('asociadoId inválido'),
  libroId: z.coerce.number().int().positive('libroId inválido'),
  comentario: optionalString,
})

export const updateEsperaEstadoSchema = z.object({
  estado: z.enum(EstadoEspera, { error: 'Estado inválido' }),
})

export const crearPrestamoSchema = z.object({
  asociadoId: z.coerce.number().int().positive('asociadoId inválido'),
  libroId: z.coerce.number().int().positive('libroId inválido'),
  estado: z.enum(EstadoPrestamo).optional().default(EstadoPrestamo.ACTIVO),
})

export const patchPrestamoSchema = z.union([
  z.object({ accion: z.literal('RENOVAR') }),
  z.object({
    estado: z.enum(EstadoPrestamo, { error: 'Estado inválido' }),
  }),
])

export const crearPagoSchema = z.object({
  asociadoId: z.coerce.number().int().positive('asociadoId inválido'),
  mes: z.enum(Mes, { error: 'Mes inválido' }),
  año: z.coerce.number().int().min(2000, 'Año inválido').max(2100, 'Año inválido'),
  estado: z.enum(EstadoPago, { error: 'Estado inválido' }),
  comentario: optionalString,
  comprobanteUrl: z.union([z.string().url(), z.literal(''), z.null()]).optional(),
})

export const updatePagoSchema = z.object({
  mes: z.enum(Mes, { error: 'Mes inválido' }),
  año: z.coerce.number().int().min(2000).max(2100),
  estado: z.enum(EstadoPago, { error: 'Estado inválido' }),
  comentario: optionalString,
  comprobanteUrl: z.union([z.string().url(), z.literal(''), z.null()]).optional(),
})

export const eventoSchema = z.object({
  titulo: z.string().trim().min(1, 'Título obligatorio'),
  descripcion: z.string().trim().min(1, 'Descripción obligatoria'),
  fecha: z.coerce.date({ error: 'Fecha inválida' }),
  estado: z.enum(EstadoEvento, { error: 'Estado inválido' }),
  imagenUrl: z.string().min(1, 'Imagen obligatoria'),
})

export const noticiaSchema = z.object({
  titulo: z.string().trim().min(1, 'Título obligatorio'),
  contenido: z.string().trim().min(1, 'Contenido obligatorio'),
  imagenUrl: z.string().optional().default(''),
})

export const tallerSchema = z.object({
  titulo: z.string().trim().min(1, 'Título obligatorio'),
  descripcion: z.string().trim().min(1, 'Descripción obligatoria'),
  imagenUrl: z.string().min(1, 'Imagen obligatoria'),
  fecha: z.coerce.date({ error: 'Fecha inválida' }),
  hora: z.string().trim().min(1, 'Hora obligatoria'),
  facilitador: z.string().trim().min(1, 'Facilitador obligatorio'),
})

const libroFieldsSchema = z.object({
  titulo: z.string().trim().min(1, 'El título es obligatorio'),
  st: z.coerce.number().int().positive().optional().nullable(),
  ISBN: optionalString,
  autor: optionalString,
  subtitulo: optionalString,
  edicion: optionalString,
  lugar: optionalString,
  editorial: optionalString,
  fechaPublicacion: optionalString,
  extension: optionalString,
  caracteristicas: optionalString,
  volumen: optionalString,
  materia: optionalString,
  bibliotecario: optionalString,
  cutter: optionalString,
})

export const libroCreateSchema = libroFieldsSchema

export const libroUpdateSchema = libroFieldsSchema.partial()
