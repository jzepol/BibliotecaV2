const { PrismaClient } = require('@prisma/client')
const nodemailer = require('nodemailer')

const prisma = new PrismaClient()

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_PASS,
  },
})

async function sendEmail({ to, subject, html }) {
  await transporter.sendMail({
    from: `"Biblioteca" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    html,
  })
}

async function checkVencimientos() {
  const hoy = new Date()
  const diaLimite = new Date(hoy.getTime() + 2 * 24 * 60 * 60 * 1000) // préstamos que vencen en 2 días

  const prestamos = await prisma.prestamo.findMany({
    where: {
      OR: [
        // Préstamos activos que vencen en los próximos 2 días
        {
          estado: 'ACTIVO',
          fechaFin: {
            lte: diaLimite,
            gte: hoy, // Solo préstamos que aún no han vencido
          },
        },
        // Préstamos que ya están vencidos (estado VENCIDO o fechaFin < hoy)
        {
          OR: [
            { estado: 'VENCIDO' },
            {
              estado: 'ACTIVO',
              fechaFin: {
                lt: hoy, // Préstamos que ya vencieron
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

  console.log(`Encontrados ${prestamos.length} préstamos que requieren recordatorio (próximos a vencer o vencidos)`)

  for (const prestamo of prestamos) {
    try {
      const fechaFin = prestamo.fechaFin ? new Date(prestamo.fechaFin) : null
      const estaVencido = fechaFin && fechaFin < hoy
      
      const subject = estaVencido 
        ? 'URGENTE: Libro vencido - Devolución requerida' 
        : 'Recordatorio de devolución de libro'
      
      const mensajeVencimiento = estaVencido 
        ? `<p style="color: #dc3545; font-weight: bold;">⚠️ ATENCIÓN: Este libro ya está VENCIDO y debe ser devuelto inmediatamente.</p>`
        : `<p>Te recordamos que el libro <strong>"${prestamo.libro.titulo}"</strong> debe ser devuelto antes del <strong>${fechaFin?.toLocaleDateString('es-AR')}</strong>.</p>`

      await sendEmail({
        to: prestamo.asociado.email,
        subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: ${estaVencido ? '#dc3545' : '#2c3e50'};">${estaVencido ? '⚠️ LIBRO VENCIDO' : 'Recordatorio de Biblioteca'}</h2>
            <p>Hola <strong>${prestamo.asociado.nombre} ${prestamo.asociado.apellido}</strong>,</p>
            ${mensajeVencimiento}
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid ${estaVencido ? '#dc3545' : '#28a745'};">
              <h3 style="margin-top: 0; color: #495057;">Detalles del préstamo:</h3>
              <p><strong>Libro:</strong> ${prestamo.libro.titulo}</p>
              <p><strong>Autor:</strong> ${prestamo.libro.autor || 'No especificado'}</p>
              <p><strong>Fecha de vencimiento:</strong> ${fechaFin?.toLocaleDateString('es-AR')}</p>
              <p><strong>Estado:</strong> <span style="color: ${estaVencido ? '#dc3545' : '#28a745'}; font-weight: bold;">${estaVencido ? 'VENCIDO' : 'ACTIVO'}</span></p>
            </div>
            <p style="font-weight: bold;">Por favor, acércate a la biblioteca para realizar la devolución ${estaVencido ? 'inmediatamente' : 'a tiempo'}.</p>
            <p>Gracias por usar nuestros servicios.</p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #dee2e6;">
            <p style="font-size: 12px; color: #6c757d;">Este es un mensaje automático de la Biblioteca.</p>
          </div>
        `,
      })
      console.log(`✅ Email enviado a ${prestamo.asociado.email} para el libro ${prestamo.libro.titulo} (${estaVencido ? 'VENCIDO' : 'PRÓXIMO A VENCER'})`)
    } catch (error) {
      console.error(`❌ Error enviando email a ${prestamo.asociado.email}:`, error)
    }
  }

  return prestamos.length
}

// Ejecutar la función
async function main() {
  try {
    console.log('Iniciando verificación de vencimientos...')
    const cantidadEnviados = await checkVencimientos()
    console.log(`✅ Proceso completado. Se enviaron ${cantidadEnviados} recordatorios.`)
  } catch (error) {
    console.error('❌ Error en el proceso:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Si se ejecuta directamente este script
if (require.main === module) {
  main()
}

module.exports = { checkVencimientos } 