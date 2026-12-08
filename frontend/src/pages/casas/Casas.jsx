// =========================================================
// Casas.jsx — Página /casas
// Encabezado del módulo + las 6 tarjetas (salen de CASAS con .map)
// =========================================================
import { CASAS } from '../../data/casas'
import TarjetaCasa from '../../components/casas/TarjetaCasa'

export default function Casas() {
  return (
    <>
      <section className="bg-barro text-manta">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-maiz">Saberes vivos</p>
          <h1 className="mt-2 text-4xl font-extrabold text-manta sm:text-5xl">Las 6 Casas de Resguardo</h1>
          <p className="mt-3 max-w-2xl text-lg text-manta/85">
            Espacios de la comunidad de Las Moras donde se guardan y se comparten los saberes otomíes.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {CASAS.map((casa) => (
          <TarjetaCasa key={casa.clave} casa={casa} />
        ))}
      </section>
    </>
  )
}
