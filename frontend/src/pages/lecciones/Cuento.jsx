import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CUENTOS, buscarCuento } from '../../data/lecciones'
import InterruptorIdioma from '../../components/lecciones/InterruptorIdioma'
import ReproductorAudio from '../../components/lecciones/ReproductorAudio'
 
export default function Cuento() {
  const { clave } = useParams()
  const cuento = buscarCuento(clave)
  const [idioma, setIdioma] = useState('es')
 
  // Al pasar a otro cuento: arriba y en español
  useEffect(() => {
    window.scrollTo(0, 0)
    setIdioma('es')
  }, [clave])
 
  if (!cuento) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Ese cuento no existe</h1>
        <Link to="/lecciones" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">Volver a Lecciones</Link>
      </section>
    )
  }
 
  const enOtomi = idioma === 'oto'
  const parrafos = enOtomi ? cuento.parrafosOto : cuento.parrafosEs
  const i = CUENTOS.indexOf(cuento)
  const siguiente = CUENTOS[i + 1]
 
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-carbon/70">
        <Link to="/lecciones" className="hover:underline">Lecciones</Link> / <b>{cuento.titulo}</b>
      </p>
      <h1 className="mt-2 text-4xl font-extrabold">{cuento.titulo}</h1>
 
      <img src={cuento.ilustracion} alt="" className="mt-6 h-60 w-full rounded-2xl bg-turquesa/20 object-cover shadow-md" />
 
      <div className="mt-6">
        <InterruptorIdioma idioma={idioma} onCambiar={setIdioma} />
      </div>
 
      {/* Texto del cuento */}
      {parrafos.length > 0 ? (
        <div lang={enOtomi ? 'oto' : 'es'} className="mt-5 space-y-4 text-lg leading-relaxed text-carbon/85">
          {parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : (
        <p className="mt-5 rounded-xl bg-maiz/15 p-4 font-semibold text-carbon/80">
          La versión en hñähñu se está preparando con hablantes de Las Moras.
        </p>
      )}
 
      <div className="mt-6">
        <ReproductorAudio src={cuento.audio} />
      </div>
 
      <nav className="mt-10 flex justify-between border-t-2 border-manta-oscura pt-5 font-extrabold text-grana" aria-label="Otros cuentos">
        <Link to="/lecciones" className="hover:underline">← Lecciones</Link>
        {siguiente && <Link to={`/lecciones/cuentos/${siguiente.clave}`} className="hover:underline">{siguiente.titulo} →</Link>}
      </nav>
    </article>
  )
}
