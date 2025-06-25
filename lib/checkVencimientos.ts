import { prisma } from '@/lib/prisma'
import { sendEmail } from './email'

export async function checkVencimientos() {
  // Establecer 'hoy' al inicio del día (00:00:00)
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  // Calcular fecha límite: dentro de 2 días (también a las 00:00:00)
  const diaLimite = new Date(hoy)
  diaLimite.setDate(diaLimite.getDate() + 2)

  const prestamos = await prisma.prestamo.findMany({
    where: {
      OR: [
        // Préstamos activos que vencen entre hoy y dentro de 2 días
        {
          estado: 'ACTIVO',
          fechaFin: {
            gte: hoy,
            lte: diaLimite,
          },
        },
        // Préstamos que ya están vencidos
        {
          OR: [
            { estado: 'VENCIDO' },
            {
              estado: 'ACTIVO',
              fechaFin: {
                lt: hoy,
              },
            },
          ],
        },
      ],
    },
    include: {
      asociado: true,
      libro: true,
    },
  })

  for (const prestamo of prestamos) {
    try {
      const fechaFin = prestamo.fechaFin ? new Date(prestamo.fechaFin) : null
      const estaVencido = fechaFin && fechaFin < hoy

      const subject = estaVencido
        ? '📚 ¡Hola! Tenés un libro pendiente de devolución'
        : '⏳ Te recordamos tu préstamo de libro'

      const mensajeVencimiento = estaVencido
        ? `<p style="color: #d63384;"><strong>Queremos contarte que el préstamo del siguiente libro ya venció.</strong></p>
           <p>Si ya lo devolviste, ¡muchas gracias! Si todavía lo tenés, te invitamos a acercarte a la biblioteca cuando te quede cómodo. También podés contactarnos si necesitás más tiempo o tenés alguna consulta.</p>`
        : `<p>Solo queríamos recordarte que el libro <strong>"${prestamo.libro.titulo}"</strong> tiene como fecha de devolución el <strong>${fechaFin?.toLocaleDateString('es-AR')}</strong>.</p>
           <p>Si necesitás más días o querés renovar el préstamo, podés comunicarte con nosotros sin problema.</p>`

      const saludoFinal = estaVencido
        ? 'Gracias por formar parte de nuestra comunidad. ¡Te esperamos pronto!'
        : 'Gracias por seguir compartiendo lecturas con nosotros.'

      await sendEmail({
        to: prestamo.asociado.email,
        subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: ${estaVencido ? '#d63384' : '#2c3e50'};">${estaVencido ? '📚 Libro pendiente de devolución' : '📖 Recordatorio de préstamo'}</h2>
            <p>Hola <strong>${prestamo.asociado.nombre} ${prestamo.asociado.apellido}</strong>,</p>
            ${mensajeVencimiento}
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid ${estaVencido ? '#d63384' : '#0d6efd'};">
              <h3 style="margin-top: 0; color: #495057;">Detalles del préstamo:</h3>
              <p><strong>Libro:</strong> ${prestamo.libro.titulo}</p>
              <p><strong>Autor:</strong> ${prestamo.libro.autor || 'No especificado'}</p>
              <p><strong>Fecha de devolución:</strong> ${fechaFin?.toLocaleDateString('es-AR')}</p>
              <p><strong>Estado:</strong> <span style="color: ${estaVencido ? '#d63384' : '#0d6efd'}; font-weight: bold;">${estaVencido ? 'VENCIDO' : 'ACTIVO'}</span></p>
            </div>
            <p style="margin: 20px 0;">
              Si necesitás más tiempo para la devolución o querés hablar con nosotros, podés contactarnos haciendo clic aquí:
            </p>
            <p style="text-align: center;">
              <a href="https://wa.me/5492657500785" target="_blank" style="display: inline-block; background-color: #25d366; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; font-weight: bold;">
                📲 Escribir a la Biblioteca por WhatsApp
              </a>
            </p>
            <p style="font-weight: bold;">Estamos para ayudarte. Si tenés alguna duda o necesitás más tiempo con el libro, no dudes en escribirnos o pasar por la Biblioteca.</p>
            <p>${saludoFinal}</p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #dee2e6;">
            <p style="font-size: 12px; color: #6c757d;">Este es un mensaje automático enviado por la Biblioteca Popular Antonio Esteban Agüero.</p>
          </div>
        `,
      })

      console.log(`Email enviado a ${prestamo.asociado.email} para el libro ${prestamo.libro.titulo} (${estaVencido ? 'VENCIDO' : 'PRÓXIMO A VENCER'})`)
    } catch (error) {
      console.error(`Error enviando email a ${prestamo.asociado.email}:`, error)
    }
  }

  return prestamos.length
}
