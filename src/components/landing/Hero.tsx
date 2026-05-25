'use client'

import '@/styles/Hero.css'
import useHeroData from '@/hooks/useHeroData'
import HeroContent from './HeroContent'
import HeroEventos from './HeroEventos'
import HeroTalleres from './HeroTalleres'
import dynamic from 'next/dynamic'
import HeroWhatsapp from './HeroWhatsapp'

const OrganizacionesAmigas = dynamic(
  () => import('../OrganizacionesAmigas/OrganizacionesAmigas'),
  { ssr: false, loading: () => <div className="hero-loading">Cargando organizaciones...</div> }
)

export default function Hero() {
  const { eventos, talleres, loading } = useHeroData()

  return (
    <section className="hero">
      <HeroContent />

      {!loading && (
        <>
          <HeroEventos eventos={eventos} />
          <hr className="hero-separator" />
          <HeroTalleres talleres={talleres} />
          <hr className="hero-separator" />
        </>
      )}

      <OrganizacionesAmigas />
      <HeroWhatsapp />
    </section>
  )
}
