const OPCIONES = [
  { valor: 'es', texto: 'Español' },
  { valor: 'oto', texto: 'Hñähñu (otomí)' },
]
 
export default function InterruptorIdioma({ idioma, onCambiar }) {
  return (
    <div className="inline-flex rounded-full bg-manta-oscura p-1 font-extrabold" role="group" aria-label="Idioma del texto">
      {OPCIONES.map((op) => (
        <button
          key={op.valor}
          type="button"
          aria-pressed={idioma === op.valor}
          onClick={() => onCambiar(op.valor)}
          className={`rounded-full px-5 py-2 transition ${idioma === op.valor ? 'bg-bosque text-manta' : 'text-bosque hover:bg-white/60'}`}
        >
          {op.texto}
        </button>
      ))}
    </div>
  )
}

export function formatearTiempo(segundos = 0) {
  const s = Math.floor(segundos)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
