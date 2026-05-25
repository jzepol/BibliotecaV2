import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getTokenFromRequest, verifyJwtToken } from './jwt'

/** Rutas API públicas (solo lectura en landing o flujo de auth). */
const PUBLIC_API_ROUTES: Array<{ path: string; methods: string[] }> = [
  { path: '/api/auth/login', methods: ['POST'] },
  { path: '/api/auth/logout', methods: ['POST'] },
  { path: '/api/auth/check', methods: ['GET'] },
  { path: '/api/catalogo', methods: ['GET'] },
  { path: '/api/eventos/proximos', methods: ['GET'] },
  { path: '/api/talleres/all', methods: ['GET'] },
]

export function isPublicApiRoute(pathname: string, method: string): boolean {
  return PUBLIC_API_ROUTES.some(
    (route) => route.path === pathname && route.methods.includes(method)
  )
}

function unauthorizedApi(message: string, status = 401) {
  return NextResponse.json({ error: message }, { status })
}

/** Solo protege rutas /api. Las páginas /dashboard se validan en el layout (Node). */
export async function requireApiAuth(request: NextRequest): Promise<NextResponse> {
  const token = getTokenFromRequest(request)
  if (!token) {
    return unauthorizedApi('No autorizado')
  }

  try {
    await verifyJwtToken(token)
    return NextResponse.next()
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes('JWT_SECRET')
        ? 'Servidor mal configurado: falta JWT_SECRET'
        : 'Token inválido o expirado'
    const status =
      err instanceof Error && err.message.includes('JWT_SECRET') ? 503 : 401
    return unauthorizedApi(message, status)
  }
}
