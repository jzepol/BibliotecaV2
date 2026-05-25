import { prisma } from '@/lib/prisma'
import { EstadoEspera, EstadoPrestamo } from '@prisma/client'

export async function crearEspera(data: {
  asociadoId: number
  libroId: number
  comentario?: string
}) {
  // Verificar si ya existe un préstamo activo para este libro
  const prestamoActivo = await prisma.prestamo.findFirst({
    where: {
      libroId: data.libroId,
      estado: 'ACTIVO'
    }
  })

  if (prestamoActivo) {
    throw new Error('Este libro ya está prestado actualmente')
  }

  // Verificar si ya existe una espera activa para este libro
  const esperaActiva = await prisma.espera.findFirst({
    where: {
      libroId: data.libroId,
      estado: EstadoEspera.ACTIVA
    }
  })

  if (esperaActiva) {
    throw new Error('Este libro ya está en lista de espera')
  }

  return await prisma.espera.create({
    data: {
      ...data,
      estado: EstadoEspera.ACTIVA
    },
    include: {
      asociado: true,
      libro: true
    }
  })
}

export async function obtenerEsperas() {
  const esperas = await prisma.espera.findMany({
    include: {
      asociado: true,
      libro: true
    },
    orderBy: { fechaEspera: 'desc' }
  })
  
  return esperas
}

export async function obtenerEsperaPorId(id: number) {
  const espera = await prisma.espera.findUnique({
    where: { id },
    include: {
      asociado: true,
      libro: true
    }
  })
  
  return espera
}

export async function actualizarEstadoEspera(id: number, estado: EstadoEspera) {
  const espera = await prisma.espera.findUnique({
    where: { id },
    include: { asociado: true, libro: true },
  })

  if (!espera) {
    throw new Error('Reserva no encontrada')
  }

  if (estado === EstadoEspera.COMPLETADA) {
    if (espera.estado !== EstadoEspera.ACTIVA) {
      throw new Error('Solo se pueden completar reservas activas')
    }

    return prisma.$transaction(async (tx) => {
      const prestamoActivo = await tx.prestamo.findFirst({
        where: { libroId: espera.libroId, estado: EstadoPrestamo.ACTIVO },
      })
      if (prestamoActivo) {
        throw new Error('Este libro ya está prestado')
      }

      const prestamosVencidos = await tx.prestamo.findFirst({
        where: { asociadoId: espera.asociadoId, estado: EstadoPrestamo.VENCIDO },
      })
      if (prestamosVencidos) {
        throw new Error('El asociado tiene préstamos vencidos pendientes')
      }

      const fechaInicio = new Date()
      const fechaFin = new Date()
      fechaFin.setDate(fechaFin.getDate() + 31)

      await tx.prestamo.create({
        data: {
          asociadoId: espera.asociadoId,
          libroId: espera.libroId,
          estado: EstadoPrestamo.ACTIVO,
          fechaInicio,
          fechaFin,
        },
      })

      return tx.espera.update({
        where: { id },
        data: { estado: EstadoEspera.COMPLETADA },
        include: { asociado: true, libro: true },
      })
    })
  }

  if (estado === EstadoEspera.CANCELADA && espera.estado !== EstadoEspera.ACTIVA) {
    throw new Error('Solo se pueden cancelar reservas activas')
  }

  return prisma.espera.update({
    where: { id },
    data: { estado },
    include: { asociado: true, libro: true },
  })
}

export async function eliminarEspera(id: number) {
  return await prisma.espera.delete({
    where: { id },
    include: {
      asociado: true,
      libro: true
    }
  })
}

export async function obtenerEsperasPorLibro(libroId: number) {
  const esperas = await prisma.espera.findMany({
    where: {
      libroId,
      estado: EstadoEspera.ACTIVA
    },
    include: {
      asociado: true
    },
    orderBy: { fechaEspera: 'asc' }
  })
  
  return esperas
}
