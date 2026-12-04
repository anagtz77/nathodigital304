import { useEffect, useState } from 'react'

export default function GaleriaCasa({ casa }) {
  const [abierta, setAbierta] = useState(null) // foto que se ve en grande

  // Cerrar la foto grande con la tecla Esc
  useEffect(() => {
    if (!abierta) return
    const cerrarConEsc = (e) => e.key === 'Escape' && setAbierta(null)
    window.addEventListener('keydown', cerrarConEsc)
    return () => window.removeEventListener('keydown', cerrarConEsc)
  }, [abierta])

  // Sin fotos registradas: no se muestra la sección
  if (!casa.galeria || casa.galeria.length === 0) return null

  return (
    <section className="mt-10" aria-label={`Galería de la casa de ${casa.nombre}`}>
      <h2 className="text-2xl font-extrabold">Galería</h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {casa.galeria.map((foto) => (
          <figure key={foto.src} className="overflow-hidden rounded-2xl bg-white/70 shadow-md">
            <button
              type="button"
              onClick={() => setAbierta(foto)}
              className="block w-full cursor-zoom-in"
              aria-label={`Ver en grande: ${foto.alt}`}
            >
              <img src={foto.src} alt={foto.alt} loading="lazy" className="h-48 w-full bg-barro/20 object-cover" />
            </button>
            {foto.pie && <figcaption className="p-3 text-sm text-carbon/80">{foto.pie}</figcaption>}
          </figure>
        ))}
      </div>

      {/* Foto en grande */}
      {abierta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={abierta.alt}
          onClick={() => setAbierta(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-carbon/90 p-4"
        >
          <button
            type="button"
            onClick={() => setAbierta(null)}
            className="absolute right-4 top-4 rounded-full bg-maiz px-4 py-2 font-extrabold text-carbon"
          >
            ✕ Cerrar
          </button>
          <img src={abierta.src} alt={abierta.alt} className="max-h-[80vh] max-w-full rounded-xl object-contain" />
          {abierta.pie && <p className="text-center text-manta">{abierta.pie}</p>}
        </div>
      )}
    </section>
  )
}