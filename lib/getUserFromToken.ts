import { cookies } from 'next/headers'
import { getTokenFromRequest, verifyJwtToken } from './jwt'

export async function getUserFromToken() {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value

  if (!token) return null

  try {
    return await verifyJwtToken(token)
  } catch {
    return null
  }
}

export async function getUserFromRequest(req: Request) {
  const token = getTokenFromRequest(req)
  if (!token) return null
  try {
    return await verifyJwtToken(token)
  } catch {
    return null
  }
}
