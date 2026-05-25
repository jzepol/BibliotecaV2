import { NextResponse } from 'next/server'
import { getAuthCookieOptions } from '../../../../../lib/auth-cookie'

export async function POST(req: Request) {
  const response = NextResponse.json({ message: 'Logout exitoso' })
  response.cookies.set('token', '', { ...getAuthCookieOptions(req.url), maxAge: 0 })
  return response
}
