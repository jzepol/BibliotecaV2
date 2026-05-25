'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiMenu } from 'react-icons/fi'
import { useAuth } from '@/context/AuthContext'
import '@/styles/Header.css'

export default function Header() {
  const [showDropdown, setShowDropdown] = useState(false)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { isAuthenticated, logout } = useAuth()

  const toggleMenu = () => setMenuAbierto(!menuAbierto)

  return (
    <header className="header">
      <button
        type="button"
        className="mobile-toggle"
        onClick={toggleMenu}
        aria-label="Abrir menú"
        aria-expanded={menuAbierto}
      >
        <FiMenu />
      </button>

      <nav className={`nav ${menuAbierto ? 'open' : ''}`}>
        <div className="nav-left">
          <Link href="/noticias" onClick={() => setMenuAbierto(false)}>
            Novedades
          </Link>

          <div
            className={`dropdown ${showDropdown ? 'open' : ''}`}
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button
              type="button"
              className="dropdown-btn"
              aria-expanded={showDropdown}
              aria-haspopup="true"
              onClick={() => setShowDropdown((v) => !v)}
            >
              Institucional ▾
            </button>
            <div className="dropdown-menu">
              <Link
                href="/institucionalidad/bibliotecas-populares"
                onClick={() => setShowDropdown(false)}
              >
                Bibliotecas Populares
              </Link>
              <Link href="/institucionalidad/infantil" onClick={() => setShowDropdown(false)}>
                Rincón Infantil
              </Link>
              <Link href="/institucionalidad/rincon-julia" onClick={() => setShowDropdown(false)}>
                Rincón Julia R. Biscontini
              </Link>
              <Link
                href="/institucionalidad/comision-directiva"
                onClick={() => setShowDropdown(false)}
              >
                Comisión Directiva
              </Link>
              <Link href="/institucionalidad/horarios" onClick={() => setShowDropdown(false)}>
                Horarios de Atención
              </Link>
              <Link
                href="/institucionalidad/estudiantesenelbarrio"
                onClick={() => setShowDropdown(false)}
              >
                Estudiantes en el Barrio
              </Link>
            </div>
          </div>
          <Link href="/eventos" onClick={() => setMenuAbierto(false)}>
            Eventos
          </Link>
          <Link href="/talleres" onClick={() => setMenuAbierto(false)}>
            Talleres
          </Link>
        </div>

        <div className="nav-central">
          <Link href="/" onClick={() => setMenuAbierto(false)}>
            Biblioteca Agüero
          </Link>
        </div>

        <div className="nav-right">
          <Link href="/asociarse" className="nav-cta-pill" onClick={() => setMenuAbierto(false)}>
            Quiero ser parte
          </Link>
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" onClick={() => setMenuAbierto(false)}>
                Panel de control
              </Link>
              <button type="button" onClick={logout} className="nav-link-button">
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuAbierto(false)}>
              Iniciar sesión
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
