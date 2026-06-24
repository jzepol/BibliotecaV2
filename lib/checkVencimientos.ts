import { prisma } from '@/lib/prisma'
import { sendEmail } from './email'

export async function checkVencimientos() {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  const diaLimite = new Date(hoy)
  diaLimite.setDate(diaLimite.getDate() + 2)

  const prestamos = await prisma.prestamo.findMany({
    where: {
      OR: [
        {
          estado: 'ACTIVO',
          fechaFin: {
            gte: hoy,
            lte: diaLimite,
          },
        },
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
        ? '¡Hola! Tenés un libro pendiente de devolución'
        : '📖 Te recordamos tu préstamo de libro'

      const mensaje = estaVencido
        ? `<p style="color: #d63384;"><strong>Notamos que el préstamo del siguiente libro ya venció.</strong></p>
           <p>Si ya lo devolviste, ¡mil gracias! Si aún lo tenés, podés acercarte cuando te quede cómodo o escribirnos si necesitás más tiempo.</p>
           <div style="margin-top: 10px; background-color: #f1f3f5; padding: 10px; border-radius: 5px;">
             <p style="margin: 0;"><strong>🕒 Horarios de Atención:</strong></p>
             <ul style="margin: 5px 0 0 15px; padding: 0;">
               <li><strong>Mañana:</strong> Lunes de 09:00 a 12:00 hs</li>
               <li><strong>Mañana:</strong> Viernes de 10:00 a 13:00 hs</li>
               <li><strong>Tarde:</strong> Lunes y Viernes de 17:00 a 20:00 hs</li>
               <li><strong>Tarde:</strong> Martes y Miercoles de 16:00 a 19:00 hs</li>
               <li><strong>Tarde:</strong> Sabado de 14:30 a 17:30 hs</li>
             </ul>
           </div>`
        : `<p>Solo queríamos recordarte que el libro <strong>"${prestamo.libro.titulo}"</strong> tiene como fecha de devolución el <strong>${fechaFin?.toLocaleDateString('es-AR')}</strong>.</p>
           <p>Si necesitás más días o querés renovarlo, estamos para ayudarte.</p>`

      const saludo = estaVencido
        ? 'Gracias por formar parte de la Biblioteca. ¡Te esperamos pronto!'
        : 'Gracias por seguir compartiendo lecturas con nosotros 💜'

      await sendEmail({
        to: prestamo.asociado.email,
        subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: ${estaVencido ? '#d63384' : '#2c3e50'};">
              ${estaVencido ? '📚 Libro vencido' : '📖 Recordatorio de préstamo'}
            </h2>
            <p>Hola <strong>${prestamo.asociado.nombre} ${prestamo.asociado.apellido}</strong>,</p>
            ${mensaje}
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid ${estaVencido ? '#d63384' : '#0d6efd'};">
              <h3 style="margin-top: 0;">📘 Detalles del préstamo:</h3>
              <p><strong>Libro:</strong> ${prestamo.libro.titulo}</p>
              <p><strong>Autor:</strong> ${prestamo.libro.autor || 'No especificado'}</p>
              <p><strong>Fecha de devolución:</strong> ${fechaFin?.toLocaleDateString('es-AR')}</p>
              <p><strong>Estado:</strong> <span style="color: ${estaVencido ? '#d63384' : '#0d6efd'}; font-weight: bold;">${estaVencido ? 'VENCIDO' : 'ACTIVO'}</span></p>
            </div>
            <p>Podés contactarnos si tenés dudas o necesitás más tiempo:</p>
            <p style="text-align: center;">
              <a href="https://wa.me/5492657500785" target="_blank" style="display: inline-block; background-color: #25d366; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; font-weight: bold;">
                📲 Escribir a la Biblioteca por WhatsApp
              </a>
            </p>
            <p>${saludo}</p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #dee2e6;">
            <p style="font-size: 12px; color: #6c757d;">Este es un mensaje automático de la Biblioteca Popular Antonio Esteban Agüero.</p>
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
