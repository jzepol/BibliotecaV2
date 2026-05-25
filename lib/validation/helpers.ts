import { NextResponse } from 'next/server'
import type { ZodError, ZodSchema } from 'zod'
import { idParamSchema } from './schemas'

export function formatZodError(error: ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.length > 0 ? issue.path.join('.') : 'body'
      return `${path}: ${issue.message}`
    })
    .join('; ')
}

export function validationErrorResponse(error: ZodError) {
  return NextResponse.json(
    { error: 'Datos inválidos', details: formatZodError(error) },
    { status: 400 }
  )
}

export function parseRouteId(
  url: URL
): { ok: true; id: number } | { ok: false; response: NextResponse } {
  const segment = url.pathname.split('/').pop()
  const result = idParamSchema.safeParse(segment)

  if (!result.success) {
    return { ok: false, response: validationErrorResponse(result.error) }
  }

  return { ok: true, id: result.data }
}

export async function parseJsonBody<T>(
  req: Request,
  schema: ZodSchema<T>
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let json: unknown

  try {
    json = await req.json()
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ error: 'JSON inválido' }, { status: 400 }),
    }
  }

  const result = schema.safeParse(json)

  if (!result.success) {
    return { ok: false, response: validationErrorResponse(result.error) }
  }

  return { ok: true, data: result.data }
}
