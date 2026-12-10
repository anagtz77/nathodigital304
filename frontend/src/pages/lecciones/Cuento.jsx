import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CUENTOS, buscarCuento } from '../../data/lecciones'
import ReproductorAudio from '../../components/lecciones/ReproductorAudio'

export default function Cuento() {
  const { clave } = useParams()
  const cuento = buscarCuento(clave)

  // Al pasar a otro cuento: sube al inicio de la página
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [clave])

  if (!cuento) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Ese cuento no existe</h1>
        <Link to="/lecciones" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">
          Volver a Lecciones
        </Link>
      </section>
    )
  }

  const i = CUENTOS.indexOf(cuento)
  const siguiente = CUENTOS[i + 1]

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-carbon/70">
        <Link to="/lecciones" className="hover:underline">Lecciones</Link> / <b>{cuento.titulo}</b>
      </p>
      <h1 className="mt-2 text-4xl font-extrabold">{cuento.titulo}</h1>

      <img
        src={cuento.ilustracion}
        alt=""
        className="mt-6 h-60 w-full rounded-2xl bg-turquesa/20 object-cover shadow-md"
      />

      {/* Texto del cuento únicamente en español */}
      <div lang="es" className="mt-6 space-y-4 text-lg leading-relaxed text-carbon/85">
        {cuento.parrafosEs.map((p, index) => (
          <p key={index}>{p}</p>
        ))}
      </div>

      {/* Ambos reproductores de audio juntos (Otomí y Español) */}
      <div className="mt-8 space-y-4">
        <ReproductorAudio
          key={`oto-${cuento.clave}`}
          src={cuento.audio}
          texto="Audio otomí"
        />
        <ReproductorAudio
          key={`es-${cuento.clave}`}
          src={cuento.audioEs}
          texto="Audio español"
        />
      </div>

      <nav className="mt-10 flex justify-between border-t-2 border-manta-oscura pt-5 font-extrabold text-grana" aria-label="Otros cuentos">
        <Link to="/lecciones" className="hover:underline">← Lecciones</Link>
        {siguiente && (
          <Link to={`/lecciones/cuentos/${siguiente.clave}`} className="hover:underline">
            {siguiente.titulo} →
          </Link>
        )}
      </nav>
    </article>
  )
}