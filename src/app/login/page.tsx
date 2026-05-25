import { Suspense } from 'react'
import LoginForm from '@/components/auth/LoginForm'

function LoginFallback() {
  return (
    <div className="login-container">
      <p>Cargando...</p>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  )
}
