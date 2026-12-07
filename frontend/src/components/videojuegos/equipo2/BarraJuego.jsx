// =========================================================
// BarraJuego.jsx — Barra de estado que comparten los 3 juegos
// (Pregunta 3/10 · Aciertos · Tiempo ...)
//
//   <BarraJuego
//     datos={[{ etiqueta: 'Pregunta', valor: '3/10' }, ...]}
//     restantes={12.4}   ← segundos que quedan (null = sin reloj)
//     total={30}         ← segundos totales (para la barrita)
//   />
// =========================================================

function formatoTiempo(segundos) {
  const s = Math.max(0, Math.ceil(segundos))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function BarraJuego({ datos, restantes = null, total = null }) {
  const conReloj = restantes !== null && total
  const poco = conReloj && restantes <= 10

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-carbon/5">
      <dl className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        {datos.map((d) => (
          <div key={d.etiqueta}>
            <dt className="text-sm font-bold text-carbon/60">{d.etiqueta}</dt>
            <dd className="text-xl font-extrabold text-bosque-oscuro">{d.valor}</dd>
          </div>
        ))}
        {conReloj && (
          <div>
            <dt className="text-sm font-bold text-carbon/60">Tiempo</dt>
            <dd role="timer" className={`text-xl font-extrabold ${poco ? 'text-grana' : 'text-bosque-oscuro'}`}>
              ⏱ {formatoTiempo(restantes)}
            </dd>
          </div>
        )}
      </dl>
      {conReloj && (
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-carbon/10" aria-hidden="true">
          <div
            className={`h-full rounded-full transition-[width] duration-200 ease-linear ${poco ? 'bg-grana' : 'bg-maiz'}`}
            style={{ width: `${Math.min(100, (restantes / total) * 100)}%` }}
          />
        </div>
      )}
    </div>
  )
}
