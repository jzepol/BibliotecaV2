import { ReactNode } from 'react'
import { getUserFromToken } from '../../../lib/getUserFromToken'
import { redirect } from 'next/navigation'
import DashboardShell from '@/components/dashboard/DashboardShell'
import '@/styles/Dashboard.css'

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getUserFromToken()

  if (!user) {
    redirect('/login?from=/dashboard')
  }

  return <DashboardShell userEmail={user.email}>{children}</DashboardShell>
}
