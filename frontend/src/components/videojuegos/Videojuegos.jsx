// =========================================================
// Videojuegos.jsx — Página /videojuegos
// Lista los 3 juegos. Cada tarjeta muestra los niveles
// Fácil / Medio / Difícil con sus estrellas o un candado 🔒.
// Sin sesión se puede ver la página, pero para jugar pide
// crear cuenta o iniciar sesión.
// =========================================================
 
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import useProgreso from '../../hooks/useProgreso'
import { JUEGOS } from '../../data/videojuegos/juegos'
import TarjetaJuego from '../../components/videojuegos/TarjetaJuego'
 
export default function Videojuegos() {
  const { usuario, cerrarSesion } = useAuth()
  const { progreso, error, nivelesDe } = useProgreso()
 
  return (
    <>
      {/* Encabezado del módulo */}
      <section className="bg-bosque-oscuro text-manta">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-maiz">Aprende jugando</p>
            <h1 className="mt-2 text-4xl font-extrabold text-manta sm:text-5xl">Videojuegos</h1>
            <p className="mt-3 text-lg text-manta/85">
              Tres juegos, tres niveles cada uno. Completa un nivel para desbloquear el siguiente y gana hasta 3 estrellas.
            </p>
          </div>
 
          {/* Recuadro de sesión */}
          {usuario ? (
            <div className="rounded-2xl bg-manta/10 px-6 py-4 ring-1 ring-manta/20">
              <p className="text-sm text-manta/75">Hola, {usuario.nombre}. Tus estrellas:</p>
              <p className="font-titulo text-3xl font-extrabold text-maiz">
                ★ {progreso?.estrellas_totales ?? 0}
                <span className="text-lg text-manta/60"> / {progreso?.estrellas_posibles ?? 27}</span>
              </p>
              <button type="button" onClick={cerrarSesion} className="text-sm font-bold text-manta underline-offset-4 hover:underline">
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Link to="/registro" state={{ desde: '/videojuegos' }} className="rounded-full bg-maiz px-6 py-3 font-extrabold text-carbon hover:bg-manta">
                Crear cuenta
              </Link>
              <Link to="/iniciar-sesion" state={{ desde: '/videojuegos' }} className="rounded-full px-6 py-3 font-extrabold text-manta ring-2 ring-manta/60 hover:bg-manta/10">
                Iniciar sesión
              </Link>
            </div>
          )}
        </div>
      </section>
 
      {/* Tarjetas de los 3 juegos */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        {error && <p className="mb-6 rounded-xl bg-grana/10 px-4 py-3 font-semibold text-grana">{error}</p>}
        <div className="grid gap-6 md:grid-cols-3">
          {JUEGOS.map((juego) => (
            <TarjetaJuego key={juego.clave} juego={juego} niveles={nivelesDe(juego.clave)} conSesion={Boolean(usuario)} />
          ))}
        </div>
      </section>
    </>
  )
}
