// =========================================================
// UbicacionCasa.jsx — Dónde está la casa y cómo llegar.
// PROPS: casa → objeto de data/casas.js (usa casa.ubicacion)
// ⚠ No cambiar el id="ubicacion": el botón 📍 de la tarjeta
//   baja directo a esta sección con ese id.
// =========================================================
export default function UbicacionCasa({ casa }) {
  const { ubicacion } = casa

  return (
    <section id="ubicacion" className="mt-10 scroll-mt-32" aria-label={`Ubicación de la casa de ${casa.nombre}`}>
      <h2 className="text-2xl font-extrabold">
        <span aria-hidden="true">📍 </span>Ubicación
      </h2>

      {/* Sin ubicación registrada */}
      {!ubicacion && (
        <p className="mt-4 rounded-2xl bg-white/70 p-5 text-lg text-carbon/80 shadow-md">
          Ubicación por confirmar.
        </p>
      )}

      {ubicacion && (
        <div className="mt-4 overflow-hidden rounded-2xl bg-white/70 shadow-md">
          {ubicacion.embedUrl && (
            <iframe
              src={ubicacion.embedUrl}
              title={`Mapa de la casa de ${casa.nombre}`}
              className="h-72 w-full border-0 sm:h-96"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}

          <div className="p-5">
            {ubicacion.referencia && <p className="text-lg text-carbon/85">{ubicacion.referencia}</p>}

            <a
              href={ubicacion.mapaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-bosque px-6 py-3 font-extrabold text-manta hover:bg-bosque-oscuro"
            >
              📍 Abrir en Google Maps
            </a>
          </div>
        </div>
      )}
    </section>
  )
}