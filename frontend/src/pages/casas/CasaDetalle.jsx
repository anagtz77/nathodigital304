// =========================================================
// CasaDetalle.jsx — Página /casas/:clave  (ej. /casas/comida)
// 1. Lee la clave de la dirección con useParams
// 2. Busca la casa en data/casas.js
// 3. Muestra: ruta, título, foto, descripción,
//    galería y ubicación (EQUIPO 3) y la navegación entre casas
// =========================================================
import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { buscarCasa } from '../../data/casas'
import NavegacionCasas from '../../components/casas/NavegacionCasas'
import GaleriaCasa from '../../components/casas/equipo3/GaleriaCasa'
import UbicacionCasa from '../../components/casas/equipo3/UbicacionCasa'

export default function CasaDetalle() {
  const { clave } = useParams()
  const { hash } = useLocation() // '#ubicacion' si vino del botón 📍
  const casa = buscarCasa(clave)

  // Al cambiar de casa: subir al inicio, o bajar a la sección del #hash
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [clave, hash])

  if (!casa) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Esa casa no existe</h1>
        <Link to="/casas" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">
          Ver las 6 casas
        </Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-10">
      {/* Ruta de navegación (breadcrumb) */}
      <p className="text-sm text-carbon/70">
        <Link to="/casas" className="hover:underline">Las 6 Casas de Resguardo</Link> / <b>{casa.nombre}</b>
      </p>
      <h1 className="mt-2 text-4xl font-extrabold">
        <span aria-hidden="true">{casa.icono} </span>Casa de {casa.nombre}
      </h1>

      <img src={casa.foto} alt={casa.fotoAlt} className="mt-6 h-72 w-full rounded-2xl bg-barro/20 object-cover shadow-md" />

      <div className="mt-6 space-y-3 text-lg text-carbon/85">
        {casa.descripcion.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {/* ★ Secciones del EQUIPO 3 */}
      <GaleriaCasa casa={casa} />
      <UbicacionCasa casa={casa} />

      <NavegacionCasas clave={casa.clave} />
    </article>
  )
}
