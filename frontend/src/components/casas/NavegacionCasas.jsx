// =========================================================
// NavegacionCasas.jsx — "← Casa anterior · Todas · Siguiente →"
// La primera casa no tiene "anterior" y la última no tiene "siguiente".
// =========================================================
import { Link } from 'react-router-dom'
import { CASAS } from '../../data/casas'

export default function NavegacionCasas({ clave }) {
  const i = CASAS.findIndex((c) => c.clave === clave)
  const anterior = CASAS[i - 1] // undefined si es la primera
  const siguiente = CASAS[i + 1] // undefined si es la última

  return (
    <nav className="mt-12 grid grid-cols-3 items-center border-t-2 border-manta-oscura pt-6 font-extrabold" aria-label="Otras casas">
      <div>
        {anterior && (
          <Link to={`/casas/${anterior.clave}`} className="text-grana hover:underline">
            ← {anterior.nombre}
          </Link>
        )}
      </div>
      <Link to="/casas" className="justify-self-center rounded-full bg-manta-oscura px-5 py-2 text-bosque-oscuro hover:bg-maiz/40">
        Todas las casas
      </Link>
      <div className="text-right">
        {siguiente && (
          <Link to={`/casas/${siguiente.clave}`} className="text-grana hover:underline">
            {siguiente.nombre} →
          </Link>
        )}
      </div>
    </nav>
  )
}
