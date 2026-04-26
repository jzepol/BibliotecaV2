import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '@/lib/prisma'

const SECRET = process.env.JWT_SECRET || 'biblioteca-super-secreto'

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
    throw new Error('Usuario no encontrado')
  }

  const validPassword = await bcrypt.compare(password, user.password)
  if (!validPassword) {
    throw new Error('Contraseña incorrecta')
  }

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '1d' })
  
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      rol: user.rol
    }
  }
}

export async function register({ email, password, rol = 'editor' }: UsuarioRegister) {
  const existingUser = await prisma.usuario.findUnique({ where: { email } })
  if (existingUser) {
    throw new Error('El usuario ya existe')
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  
  const user = await prisma.usuario.create({
    data: {
      email,
      password: hashedPassword,
      rol
    }
  })

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '1d' })
  
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      rol: user.rol
    }
  }
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET) as { id: number; email: string }
  } catch {
    throw new Error('Token inválido')
  }
}