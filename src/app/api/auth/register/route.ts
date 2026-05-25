import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { prisma } from '../../../../../lib/prisma'
import { parseJsonBody } from '../../../../../lib/validation/helpers'
import { registerSchema } from '../../../../../lib/validation/schemas'

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonBody(req, registerSchema)
    if (!parsed.ok) return parsed.response

    const { email, password, rol } = parsed.data

    const userExists = await prisma.usuario.findUnique({ where: { email } })
    if (userExists) {
      return NextResponse.json({ error: 'Usuario ya registrado' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await prisma.usuario.create({
      data: {
        email,
        password: hashedPassword,
        rol: rol ?? 'editor',
      },
    })

    return NextResponse.json({
      user: { id: newUser.id, email: newUser.email, rol: newUser.rol },
    })
  } catch (error) {
    console.error('Error al registrar usuario:', error)
    return NextResponse.json({ error: 'Error al registrar usuario' }, { status: 500 })
  }
}
