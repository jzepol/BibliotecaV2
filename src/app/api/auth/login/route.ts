import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { prisma } from '../../../../../lib/prisma'
import { getJwtSecret, signJwtToken } from '../../../../../lib/jwt'
import { getAuthCookieOptions } from '../../../../../lib/auth-cookie'
import {
  clearLoginRateLimit,
  getClientIp,
  isLoginRateLimited,
  recordLoginFailure,
} from '../../../../../lib/login-rate-limit'
import { formatZodError } from '../../../../../lib/validation/helpers'
import { loginSchema } from '../../../../../lib/validation/schemas'

function resolveRedirectUrl(req: Request, fromParam: string | null): URL {
  const base = new URL(req.url)
  const destino =
    fromParam?.startsWith('/dashboard') ? fromParam : '/dashboard'
  return new URL(destino, base.origin)
}

async function parseCredentials(
  req: Request
): Promise<
  | { ok: true; data: { email: string; password: string } }
  | { ok: false; message: string }
> {
  const contentType = req.headers.get('content-type') || ''
  let raw: unknown

  try {
    if (contentType.includes('application/json')) {
      raw = await req.json()
    } else {
      const form = await req.formData()
      raw = { email: form.get('email'), password: form.get('password') }
    }
  } catch {
    return { ok: false, message: 'Datos de login inválidos' }
  }

  const result = loginSchema.safeParse(raw)
  if (!result.success) {
    return { ok: false, message: formatZodError(result.error) }
  }

  return { ok: true, data: result.data }
}

export async function POST(req: Request) {
  const ip = getClientIp(req)
  const rateCheck = isLoginRateLimited(ip)
  const url = new URL(req.url)
  const wantsRedirect = url.searchParams.get('redirect') === '1'
  const fromParam = url.searchParams.get('from')

  if (rateCheck.limited) {
    const message = 'Demasiados intentos. Intentá de nuevo más tarde.'
    if (wantsRedirect) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('error', message)
      if (fromParam) loginUrl.searchParams.set('from', fromParam)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.json(
      { error: message },
      {
        status: 429,
        headers: rateCheck.retryAfterSec
          ? { 'Retry-After': String(rateCheck.retryAfterSec) }
          : undefined,
      }
    )
  }

  try {
    getJwtSecret()
  } catch (err) {
    console.error('JWT_SECRET no configurado:', err)
    if (wantsRedirect) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('error', 'Servidor mal configurado (JWT_SECRET)')
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.json({ error: 'Servidor mal configurado' }, { status: 500 })
  }

  const credentials = await parseCredentials(req)

  if (!credentials.ok) {
    if (wantsRedirect) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('error', credentials.message)
      if (fromParam) loginUrl.searchParams.set('from', fromParam)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.json({ error: credentials.message }, { status: 400 })
  }

  const { email, password } = credentials.data

  const user = await prisma.usuario.findUnique({ where: { email } })
  const validPassword =
    user != null ? await bcrypt.compare(password, user.password) : false

  if (!user || !validPassword) {
    recordLoginFailure(ip)
    const message = 'Credenciales inválidas'
    if (wantsRedirect) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('error', message)
      if (fromParam) loginUrl.searchParams.set('from', fromParam)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.json({ error: message }, { status: 401 })
  }

  clearLoginRateLimit(ip)

  const token = await signJwtToken({ id: user.id, email: user.email })
  const cookieOptions = getAuthCookieOptions(req.url)

  if (wantsRedirect) {
    const response = NextResponse.redirect(resolveRedirectUrl(req, fromParam))
    response.cookies.set('token', token, cookieOptions)
    return response
  }

  const response = NextResponse.json({ message: 'Login exitoso' })
  response.cookies.set('token', token, cookieOptions)
  return response
}
