'use client'

import CatalogoGrid from '@/components/dashboard/CatalogoGrid'
import '@/styles/Dashboard.css'

export default function CatalogoPage() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-form form-fullwidth">
        <CatalogoGrid />
      </div>
    </div>
  )
}
