'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import '@/styles/LoginForm.css'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isAuthenticated } = useAuth()

  const from = searchParams.get('from')
  const error = searchParams.get('error') || ''

  const destinoSeguro = from?.startsWith('/dashboard') ? from : '/dashboard'
  const loginAction = `/api/auth/login?redirect=1&from=${encodeURIComponent(destinoSeguro)}`

  if (isAuthenticated) {
    router.replace(destinoSeguro)
    return null
  }

  return (
    <div className="login-container">
      <form action={loginAction} method="POST" className="login-box">
        <h2>Iniciar sesión</h2>

        {error && <p className="login-error">{error}</p>}

        <div className="login-field">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
          />
        </div>

        <div className="login-field">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="login-submit">
          Ingresar
        </button>
      </form>
    </div>
  )
}
