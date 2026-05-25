const MAX_FAILURES = 5
const WINDOW_MS = 15 * 60 * 1000 // 15 minutos

interface Entry {
  failures: number
  windowStart: number
}

const attempts = new Map<string, Entry>()

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown'
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown'
}

export function isLoginRateLimited(ip: string): { limited: boolean; retryAfterSec?: number } {
  const now = Date.now()
  const entry = attempts.get(ip)

  if (!entry) {
    return { limited: false }
  }

  if (now - entry.windowStart > WINDOW_MS) {
    attempts.delete(ip)
    return { limited: false }
  }

  if (entry.failures >= MAX_FAILURES) {
    const retryAfterSec = Math.ceil((entry.windowStart + WINDOW_MS - now) / 1000)
    return { limited: true, retryAfterSec: Math.max(retryAfterSec, 1) }
  }

  return { limited: false }
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now()
  let entry = attempts.get(ip)

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    entry = { failures: 0, windowStart: now }
  }

  entry.failures += 1
  attempts.set(ip, entry)
}

export function clearLoginRateLimit(ip: string): void {
  attempts.delete(ip)
}
