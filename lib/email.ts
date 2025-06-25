import nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendEmail({ to, subject, html }: { to: string, subject: string, html: string }) {
  await transporter.sendMail({
    from: `"Biblioteca" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    html,
  })
}
