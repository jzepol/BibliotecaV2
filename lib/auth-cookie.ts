/** Opciones de cookie de sesión. `secure` solo en HTTPS (no depende de NODE_ENV). */
export function getAuthCookieOptions(requestUrl: string) {
  const protocol = new URL(requestUrl).protocol
  return {
    httpOnly: true,
    secure: protocol === 'https:',
    sameSite: 'lax' as const,
    maxAge: 60 * 60 * 24,
    path: '/',
  }
}
