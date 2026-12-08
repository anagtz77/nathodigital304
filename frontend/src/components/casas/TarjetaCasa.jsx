// =========================================================
// TarjetaCasa.jsx — Tarjeta de una casa en la página /casas
//   + Ver más   → /casas/<clave>
//   📍 Ubicación → /casas/<clave>#ubicacion (baja directo al mapa)
// =========================================================
import { Link } from 'react-router-dom'

export default function TarjetaCasa({ casa }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white/70 shadow-md">
      <img src={casa.foto} alt={casa.fotoAlt} loading="lazy" className="h-44 w-full bg-barro/20 object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl font-extrabold">
          <span aria-hidden="true">{casa.icono} </span>
          Casa de {casa.nombre}
        </h2>
        <p className="mt-2 flex-1 text-carbon/75">{casa.resumen}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to={`/casas/${casa.clave}`} className="rounded-full bg-bosque px-5 py-2 font-extrabold text-manta hover:bg-bosque-oscuro">
            + Ver más
          </Link>
          <Link to={`/casas/${casa.clave}#ubicacion`} className="rounded-full border-2 border-bosque px-5 py-2 font-extrabold text-bosque hover:bg-bosque/10">
            📍 Ubicación
          </Link>
        </div>
      </div>
    </article>
  )
}
