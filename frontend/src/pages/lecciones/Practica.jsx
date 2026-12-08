import { Link, useParams } from 'react-router-dom'
import { PRACTICAS } from '../../data/lecciones'
import MisPrimerasPalabras from '../../components/lecciones/equipo4/MisPrimerasPalabras'
import EscuchaYElige from '../../components/lecciones/equipo4/EscuchaYElige'
 
// clave de la práctica → componente que la dibuja
const COMPONENTES = {
  'primeras-palabras': MisPrimerasPalabras,
  'escucha-y-elige': EscuchaYElige,
}
 
export default function Practica() {
  const { clave } = useParams()
  const practica = PRACTICAS.find((p) => p.clave === clave)
  const Componente = COMPONENTES[clave]
 
  if (!practica || !Componente) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Esa práctica no existe</h1>
        <Link to="/lecciones" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">Volver a Lecciones</Link>
      </section>
    )
  }
 
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-sm text-carbon/70">
        <Link to="/lecciones" className="hover:underline">Lecciones</Link> / <b>{practica.titulo}</b>
      </p>
      <h1 className="mt-2 text-4xl font-extrabold">
        <span aria-hidden="true">{practica.icono} </span>{practica.titulo}
      </h1>
      <p className="mt-2 text-lg text-carbon/75">{practica.descripcion}</p>
 
      <div className="mt-8">
        <Componente />
      </div>
    </section>
  )
}
