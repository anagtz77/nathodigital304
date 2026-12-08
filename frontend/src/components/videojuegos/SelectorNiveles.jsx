// =========================================================
// SelectorNiveles.jsx — Botones Fácil / Medio / Difícil
// Muestra en cada nivel: estrellas ganadas o candado 🔒.
//   - Sin sesión: un botón "Inicia sesión para jugar".
// =========================================================
 
import { Link } from 'react-router-dom'
import Estrellas from '../ui/Estrellas'
import { NOMBRES_NIVEL } from '../../data/videojuegos/juegos'
 
export default function SelectorNiveles({ clave, niveles, conSesion }) {
  if (!conSesion) {
    return (
      <Link
        to="/iniciar-sesion"
        state={{ desde: `/videojuegos/${clave}/nivel/1` }}  // después de iniciar sesión, regresa al juego que eligió
        className="block rounded-full bg-maiz py-2.5 text-center font-extrabold text-carbon transition hover:bg-maiz/80"
      >
        Inicia sesión para jugar
      </Link>
    )
  }
 
  return (
    <ul className="grid grid-cols-3 gap-2" aria-label="Niveles de dificultad">
      {[1, 2, 3].map((numero) => {
        const n = niveles.find((x) => x.nivel === numero) ?? { desbloqueado: numero === 1, estrellas: 0 }
        const nombre = NOMBRES_NIVEL[numero]
 
        if (!n.desbloqueado) {
          return (
            <li key={numero}>
              <span
                className="flex h-full flex-col items-center gap-1 rounded-xl bg-carbon/5 px-2 py-3 text-center text-carbon/45"
                title={`Completa el nivel ${NOMBRES_NIVEL[numero - 1]} para desbloquearlo`}
              >
                <span aria-hidden="true">🔒</span>
                <span className="text-sm font-bold">{nombre}</span>
                <span className="sr-only">(bloqueado)</span>
              </span>
            </li>
          )
        }
 
        return (
          <li key={numero}>
            <Link
              to={`/videojuegos/${clave}/nivel/${numero}`}
              className="flex h-full flex-col items-center gap-1 rounded-xl border-2 border-bosque/20 bg-manta px-2 py-3 text-center transition hover:border-bosque hover:bg-white"
            >
              <span className="text-sm font-extrabold text-bosque-oscuro">{nombre}</span>
              <Estrellas cantidad={n.estrellas} />
              <span className="text-xs font-bold text-grana">{n.completado ? 'Repetir' : 'Jugar'}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
