// =========================================================
// TarjetaJuego.jsx — Tarjeta de cada juego en /videojuegos
// =========================================================
 
import SelectorNiveles from './SelectorNiveles'
import imagenTrivia from '../../assets/img/juegos/trivia.svg'
import imagenAhorcado from '../../assets/img/juegos/ahorcado.svg'
import imagenMemorama from '../../assets/img/juegos/memorama.svg'

// Ilustración de cada juego (src/assets/img/juegos/). Si un juego nuevo no tiene, se ve el rombo de siempre.
const IMAGENES = { trivia: imagenTrivia, ahorcado: imagenAhorcado, memorama: imagenMemorama }
 
export default function TarjetaJuego({ juego, niveles, conSesion }) {
  const estrellas = niveles.reduce((suma, n) => suma + n.estrellas, 0)
 
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-carbon/5">
      {/* Imagen del juego (src/assets/img/juegos/) */}
      <div className={`grid h-36 place-items-center overflow-hidden ${juego.color}`} aria-hidden="true">
        {IMAGENES[juego.clave] ? (
          <img src={IMAGENES[juego.clave]} alt="" className="h-36 w-full object-contain" />
        ) : (
          <div className="h-14 w-14 rotate-45 rounded-lg bg-manta/25 ring-4 ring-manta/40" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-2xl font-extrabold">{juego.nombre}</h2>
          {conSesion && <span className="text-sm font-bold text-barro">★ {estrellas}/9</span>}
        </div>
        <p className="mt-2 flex-1 text-carbon/75">{juego.descripcion}</p>
        <div className="mt-5">
          <SelectorNiveles clave={juego.clave} niveles={niveles} conSesion={conSesion} />
        </div>
      </div>
    </article>
  )
}
