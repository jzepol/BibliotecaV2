// app/dashboard/prestamos/page.tsx
'use client'

import PrestamosGrid from '@/components/dashboard/PrestamosGrid'
import '@/styles/Dashboard.css'

export default function PrestamosPage() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-form form-fullwidth">
        <PrestamosGrid />
      </div>
    </div>
  )
}
