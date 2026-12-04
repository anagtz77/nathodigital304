import { CUENTOS, PRACTICAS } from '../../data/lecciones'
import TarjetaLeccion from '../../components/lecciones/equipo4/TarjetaLeccion'
 
export default function Lecciones() {
  return (
    <>
      <section className="bg-turquesa text-manta">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-maiz">Hñähñu · Ñätho</p>
          <h1 className="mt-2 text-4xl font-extrabold text-manta sm:text-5xl">Lecciones interactivas de otomí</h1>
          <p className="mt-3 max-w-2xl text-lg text-manta/90">Lee, escucha y practica. No necesitas cuenta para aprender.</p>
        </div>
      </section>
 
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-extrabold">Cuento, poema y leyenda</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {CUENTOS.map((c) => (
            <TarjetaLeccion key={c.clave} titulo={c.titulo} descripcion={c.resumen} icono={c.icono} imagen={c.ilustracion} ruta={`/lecciones/cuentos/${c.clave}`} />
          ))}
        </div>
 
        <h2 className="mt-12 text-2xl font-extrabold">Practica</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {PRACTICAS.map((p) => (
            <TarjetaLeccion key={p.clave} titulo={p.titulo} descripcion={p.descripcion} icono={p.icono} ruta={`/lecciones/practica/${p.clave}`} etiqueta="PRÁCTICA" />
          ))}
        </div>
      </div>
    </>
  )
}
