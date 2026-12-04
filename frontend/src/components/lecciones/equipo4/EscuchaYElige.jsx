import { useMemo, useRef, useState } from 'react'
import { PALABRAS } from '../../../data/lecciones'

function mezclar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export default function EscuchaYElige() {
  const audioRef = useRef(null)
  const [mazo, setMazo] = useState(() => mezclar(PALABRAS))
  const [indice, setIndice] = useState(0)
  const [elegida, setElegida] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [imagenesRotas, setImagenesRotas] = useState({})

  const palabraCorrecta = mazo[indice]

  // Genera 4 opciones: la correcta + 3 al azar mezcladas cada vez que cambia la palabra
  const opciones = useMemo(() => {
    const otras = PALABRAS.filter((p) => p.id !== palabraCorrecta.id)
    const tresAlAzar = mezclar(otras).slice(0, 3)
    return mezclar([palabraCorrecta, ...tresAlAzar])
  }, [palabraCorrecta])

  const reproducir = () => {
    if (palabraCorrecta?.audio && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
      return
    }
    // Respaldo de voz mientras se cargan los archivos de audio reales
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const voz = new SpeechSynthesisUtterance(palabraCorrecta.espanol)
      voz.lang = 'es-MX'
      window.speechSynthesis.speak(voz)
    }
  }

  const seleccionar = (opcion) => {
    if (elegida) return // Evita cambiar la respuesta una vez elegida
    setElegida(opcion)
    if (opcion.id === palabraCorrecta.id) {
      setAciertos((prev) => prev + 1)
    }
  }

  const siguiente = () => {
    setElegida(null)
    if (indice + 1 >= mazo.length) {
      // Al terminar todas las palabras, vuelve a mezclar en un orden nuevo
      setMazo(mezclar(PALABRAS))
      setIndice(0)
    } else {
      setIndice((prev) => prev + 1)
    }
  }

  const esCorrecta = elegida?.id === palabraCorrecta.id
  const coloresRespaldo = ['bg-maiz/80', 'bg-barro/40', 'bg-bosque/40', 'bg-maiz/45']

  return (
    <div className="mx-auto max-w-3xl text-center">
      {/* Contador de aciertos */}
      <p className="text-sm font-bold text-carbon/75">
        Aciertos: <span className="font-extrabold text-bosque">{aciertos}</span>
      </p>

      {/* Botón grande para reproducir la palabra */}
      <div className="mt-3">
        {palabraCorrecta?.audio && (
          <audio ref={audioRef} src={palabraCorrecta.audio} preload="auto" />
        )}
        <button
          type="button"
          onClick={reproducir}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-bosque px-7 py-3 text-lg font-extrabold text-manta shadow-md transition hover:bg-bosque-oscuro active:scale-95"
        >
          <span aria-hidden="true">🔊</span> Escuchar palabra
        </button>
      </div>

      {/* Cuadrícula de 4 imágenes */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {opciones.map((op, i) => {
          const seleccionada = elegida?.id === op.id
          const correcta = op.id === palabraCorrecta.id
          const sinImagen = !op.imagen || imagenesRotas[op.id]

          let borde = 'border-transparent hover:border-bosque/40'
          if (elegida) {
            if (correcta) borde = 'border-bosque ring-4 ring-bosque/30'
            else if (seleccionada) borde = 'border-grana ring-4 ring-grana/30'
            else borde = 'border-transparent opacity-50'
          }

          return (
            <button
              key={op.id}
              type="button"
              onClick={() => seleccionar(op)}
              disabled={Boolean(elegida)}
              className={`group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-4 shadow-sm transition ${borde} ${
                sinImagen ? coloresRespaldo[i % coloresRespaldo.length] : 'bg-turquesa/20'
              }`}
            >
              {!sinImagen ? (
                <img
                  src={op.imagen}
                  alt={elegida ? op.espanol : ''}
                  onError={() =>
                    setImagenesRotas((prev) => ({ ...prev, [op.id]: true }))
                  }
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-3">
                  <span className="rounded-full bg-carbon/70 px-2.5 py-0.5 text-[11px] font-bold text-manta">
                    Foto provisional
                  </span>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Mensaje de retroalimentación y botón Siguiente */}
      {elegida && (
        <div
          className={`mt-6 rounded-2xl p-5 ${
            esCorrecta ? 'bg-bosque/15 text-bosque-oscuro' : 'bg-grana/15 text-grana'
          }`}
        >
          <p className="text-lg font-extrabold">
            {esCorrecta ? '¡Muy bien!' : '¡Casi! Intenta con la siguiente'}
          </p>
          <p className="mt-1 text-sm text-carbon/85">
            <b>{palabraCorrecta.otomi}</b> significa <b>{palabraCorrecta.espanol}</b>
          </p>

          <button
            type="button"
            onClick={siguiente}
            className="mt-4 inline-flex cursor-pointer items-center gap-1 rounded-full bg-maiz px-6 py-2 font-extrabold text-bosque-oscuro shadow-sm transition hover:brightness-95"
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  )
}