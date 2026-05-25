import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isPublicApiRoute, requireApiAuth } from '../lib/auth-middleware'

/**
 * El middleware solo protege APIs.
 * /dashboard se protege en app/dashboard/layout.tsx (mismo runtime Node que el login).
 * Evita doble verificación Edge/Node que causaba el bucle login?from=/dashboard.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const method = request.method

  if (!pathname.startsWith('/api/')) {
    return NextResponse.next()
  }

  if (isPublicApiRoute(pathname, method)) {
    return NextResponse.next()
  }

  return requireApiAuth(request)
}

export const config = {
  matcher: ['/api/:path*'],
}
