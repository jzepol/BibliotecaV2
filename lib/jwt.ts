import { jwtVerify } from 'jose/jwt/verify'
import { SignJWT } from 'jose/jwt/sign'
import type { NextRequest } from 'next/server'

export interface JwtPayload {
  id: number
  email: string
}

/** Exige JWT_SECRET definido (sin fallback). Mínimo 32 caracteres. */
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim()
  if (!secret) {
    throw new Error('JWT_SECRET no está definido en las variables de entorno')
  }
  if (secret.length < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 caracteres')
  }
  return secret
}

function secretKey() {
  return new TextEncoder().encode(getJwtSecret())
}

export function getTokenFromRequest(req: NextRequest | Request): string {
  const cookies =
    'cookies' in req && typeof req.cookies?.get === 'function'
      ? req.cookies.get('token')?.value
      : undefined

  const authHeader = req.headers.get('authorization')
  const bearer = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader?.replace('Bearer ', '')

  return cookies || bearer || ''
}

function normalizeId(id: unknown): number | null {
  if (typeof id === 'number' && Number.isInteger(id)) return id
  if (typeof id === 'string' && /^\d+$/.test(id)) return parseInt(id, 10)
  return null
}

function parseJwtPayload(payload: Record<string, unknown>): JwtPayload {
  const id = normalizeId(payload.id)
  const email = payload.email
  if (id === null || typeof email !== 'string') {
    throw new Error('Token inválido')
  }
  return { id, email }
}

export async function signJwtToken(payload: JwtPayload): Promise<string> {
  return new SignJWT({ id: payload.id, email: payload.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('1d')
    .sign(secretKey())
}

export async function verifyJwtToken(token: string): Promise<JwtPayload> {
  const { payload } = await jwtVerify(token, secretKey(), {
    algorithms: ['HS256'],
  })
  return parseJwtPayload(payload as Record<string, unknown>)
}
