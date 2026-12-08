import { Link } from 'react-router-dom'
 
export default function TarjetaLeccion({ titulo, descripcion, icono, imagen, ruta, etiqueta }) {
  return (
    <Link to={ruta} className="group flex flex-col overflow-hidden rounded-2xl bg-white/70 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {imagen ? (
        <img src={imagen} alt="" loading="lazy" className="h-36 w-full bg-turquesa/20 object-cover" />
      ) : (
        <div className="flex h-36 items-center justify-center bg-turquesa text-5xl" aria-hidden="true">{icono}</div>
      )}
      <div className="flex flex-1 flex-col p-5">
        {etiqueta && (
          <span className="w-fit rounded-full bg-maiz/30 px-2 py-0.5 text-xs font-extrabold text-bosque-oscuro">{etiqueta}</span>
        )}
        <h3 className="mt-2 text-xl font-extrabold">{titulo}</h3>
        <p className="mt-1 flex-1 text-carbon/75">{descripcion}</p>
        <span className="mt-3 font-extrabold text-grana group-hover:underline">Empezar →</span>
      </div>
    </Link>
  )
}
