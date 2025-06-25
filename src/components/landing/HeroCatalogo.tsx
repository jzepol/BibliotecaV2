import { useEffect, useState } from 'react'
import { CatalogoItem, Libro } from '../dashboard/CatalogoGrid'

export default function HeroCatalogo() {
  const [libros, setLibros] = useState<Libro[]>([])
  const [filtro, setFiltro] = useState('')

  useEffect(() => {
    fetch('/api/catalogo')
      .then(res => res.json())
      .then(data => setLibros(data))
  }, [])

  const filtrados = libros.filter(l =>
    l.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
    l.subtitulo?.toLowerCase().includes(filtro.toLowerCase()) ||
    l.autor?.toLowerCase().includes(filtro.toLowerCase())
  ).slice(0, 4)

  return (
    <div className="hero-catalogo">
      <h2>Catálogo rápido</h2>
      <input
        type="text"
        placeholder="Buscar libro por título, subtítulo o autor"
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
        style={{ marginBottom: 16, padding: 8, width: '100%', maxWidth: 320 }}
      />
      <div className="catalogo-items-hero">
        {filtro.length > 0 && filtrados.length === 0 && <span>No se encontraron libros.</span>}
        {filtro.length > 0 && filtrados.map(libro => (
          <CatalogoItem key={libro.id} libro={libro} />
        ))}
      </div>
    </div>
  )
} 