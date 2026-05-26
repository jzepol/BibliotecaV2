import Image from 'next/image'
import { FiBookOpen, FiUsers, FiBook } from 'react-icons/fi'

export default function HeroContent() {
  return (
    <div className="hero-content">
      <Image
        src="/logo.png"
        alt="Logo Biblioteca"
        width={200}
        height={200}
        className="hero-logo"
        priority
      />
      <h1 className="titulo-institucional">Biblioteca Antonio Esteban Agüero</h1>
      <p className="hero-subtitulo">
        30 años promoviendo la lectura, el encuentro y la autogestión cultural en Villa Mercedes,
        San Luis.
      </p>
      <a href="/asociarse" className="hero-button">
        ¡Quiero asociarme!
      </a>

     {/*  <div className="hero-servicios">
        <div className="hero-servicio-card">
          <span className="hero-servicio-icono" aria-hidden>
            <FiBookOpen />
          </span>
          <h3>Préstamos</h3>
          <p>Accedé al catálogo y llevate libros a casa con tu carnet de socio.</p>
        </div>
        <div className="hero-servicio-card">
          <span className="hero-servicio-icono" aria-hidden>
            <FiUsers />
          </span>
          <h3>Talleres</h3>
          <p>Talleres culturales y educativos abiertos a la comunidad.</p>
        </div>
        <div className="hero-servicio-card">
          <span className="hero-servicio-icono" aria-hidden>
            <FiBook />
          </span>
          <h3>Catálogo</h3>
          <p>Miles de títulos para explorar, consultar y descubrir.</p>
        </div>
      </div> */}
    </div>
  )
}
