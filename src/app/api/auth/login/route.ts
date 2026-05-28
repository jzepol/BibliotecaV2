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

// ✅ Función corregida - ahora devuelve siempre URL absoluta
function getBaseUrl(req: Request): string {
  const proto = req.headers.get('x-forwarded-proto') || 'https'
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || 'biblioaguero.com.ar'
  return `${proto}://${host}`
}

function resolveRedirectUrl(fromParam: string | null, req: Request): URL {
  const base = getBaseUrl(req)
  const destino = fromParam?.startsWith('/dashboard') ? fromParam : '/dashboard'
  return new URL(destino, base)
}

function buildLoginErrorPath(error: string, fromParam?: string | null, req?: Request): URL {
  const base = req ? getBaseUrl(req) : 'https://biblioaguero.com.ar'
  const params = new URLSearchParams({ error })
  if (fromParam) params.set('from', fromParam)
  return new URL(`/login?${params.toString()}`, base)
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
      return NextResponse.redirect(buildLoginErrorPath(message, fromParam, req))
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
      return NextResponse.redirect(buildLoginErrorPath('Servidor mal configurado (JWT_SECRET)', undefined, req))
    }
    return NextResponse.json({ error: 'Servidor mal configurado' }, { status: 500 })
  }

  const credentials = await parseCredentials(req)

  if (!credentials.ok) {
    if (wantsRedirect) {
      return NextResponse.redirect(buildLoginErrorPath(credentials.message, fromParam, req))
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
      return NextResponse.redirect(buildLoginErrorPath(message, fromParam, req))
    }
    return NextResponse.json({ error: message }, { status: 401 })
  }

  clearLoginRateLimit(ip)

  const token = await signJwtToken({ id: user.id, email: user.email })
  const cookieOptions = getAuthCookieOptions(req.url)

  if (wantsRedirect) {
    const redirectUrl = resolveRedirectUrl(fromParam, req)
    const response = NextResponse.redirect(redirectUrl)
    response.cookies.set('token', token, cookieOptions)
    return response
  }

  const response = NextResponse.json({ message: 'Login exitoso' })
  response.cookies.set('token', token, cookieOptions)
  return response
}