import bcrypt from 'bcrypt'
import { prisma } from '@/lib/prisma'
import { getJwtSecret, signJwtToken, verifyJwtToken } from '../../lib/jwt'

export interface UsuarioLogin {
  email: string
  password: string
}

export interface UsuarioRegister {
  email: string
  password: string
  rol?: string
}

export async function login({ email, password }: UsuarioLogin) {
  const user = await prisma.usuario.findUnique({ where: { email } })
  if (!user) {
    throw new Error('Credenciales inválidas')
  }

  const validPassword = await bcrypt.compare(password, user.password)
  if (!validPassword) {
    throw new Error('Credenciales inválidas')
  }

  const token = await signJwtToken({ id: user.id, email: user.email })

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      rol: user.rol,
    },
  }
}

export async function register({ email, password, rol = 'editor' }: UsuarioRegister) {
  const existingUser = await prisma.usuario.findUnique({ where: { email } })
  if (existingUser) {
    throw new Error('El usuario ya existe')
  }

  getJwtSecret()
  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.usuario.create({
    data: {
      email,
      password: hashedPassword,
      rol,
    },
  })

  const token = await signJwtToken({ id: user.id, email: user.email })

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      rol: user.rol,
    },
  }
}

export async function verifyToken(token: string) {
  return verifyJwtToken(token)
}
