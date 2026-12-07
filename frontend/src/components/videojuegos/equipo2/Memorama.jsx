// =========================================================
// Memorama.jsx — Encontrar las parejas (EQUIPO 2)
// Un solo componente sirve para los 3 niveles.
//
// PROPS (ya se las manda pages/videojuegos/JugarNivel.jsx):
//   nivel       → 1, 2 o 3
//   config      → lo que cambia en cada nivel (data/videojuegos/juegos.js → 'memorama')
//   onTerminar  → se llama UNA SOLA VEZ al terminar el nivel:
//                   onTerminar({ puntaje: 800, estrellas: 2, completado: true })
//                 Eso abre la ventana de resultado y GUARDA el progreso.
//
// REGLAS QUE REVISA DJANGO (si no se cumplen, no se guarda):
//   completado: true → estrellas de 1 a 3 · completado: false → estrellas en 0
//   puntaje: número entero de 0 a 100000
//
// CÓMO FUNCIONA:
//   - Cada partida toma al azar config.pares pares de memorama.js.
//   - Cada par = una carta con la IMAGEN (o, si todavía no tiene foto, su significado
//     en español) + una carta con la PALABRA en otomí. Así se aprende vocabulario.
//   - Se voltean 2 cartas por intento. Si son pareja se quedan; si no, se tapan de nuevo.
//   - Al encontrar un par se muestra su significado en español.
//   - config.columnas = columnas de la cuadrícula · config.segundos (nivel 3) = reloj.
//
// CÓMO CALIFICA:
//   Se completa al encontrar TODAS las parejas (si se acaba el tiempo: no completado, 0 estrellas)
//   Estrellas: 3 = intentos ≤ pares + 4 · 2 = intentos ≤ pares × 2 · 1 = más intentos
//   Puntaje: 1000 − (intentos − pares) × 20  (mínimo 100)
//
// CONTENIDO: src/data/videojuegos/memorama.js
//   (cuando un par tenga imagen, la carta muestra la foto en lugar del significado)
// =========================================================

import { useEffect, useRef, useState } from 'react'
import { PARES_MEMORAMA } from '../../../data/videojuegos/memorama'
import { barajar, tomarAlAzar } from '../../../utils/barajar'
import useCuentaRegresiva from '../../../hooks/useCuentaRegresiva'
import BarraJuego from './BarraJuego'

const MENSAJE_INICIAL = 'Voltea dos cartas para buscar una pareja.'

// Cada par genera 2 cartas: la de imagen/significado y la de la palabra en otomí
function prepararCartas(config) {
  return barajar(
    tomarAlAzar(PARES_MEMORAMA, config.pares).flatMap((par) => [
      { uid: `${par.id}-imagen`, id: par.id, lado: 'imagen', par },
      { uid: `${par.id}-palabra`, id: par.id, lado: 'palabra', par },
    ]),
  )
}

// Las palabras largas se escriben más chicas para que quepan en la carta
function tamanoDeTexto(texto) {
  if (texto.length <= 8) return 'text-base sm:text-2xl'
  if (texto.length <= 16) return 'text-xs sm:text-lg'
  return 'text-[10px] sm:text-sm'
}

function Carta({ carta, numero, volteada, encontrada, onElegir }) {
  const { par, lado } = carta
  const esPalabra = lado === 'palabra'
  const texto = esPalabra ? par.palabra : par.significado
  const visible = volteada || encontrada
  const caraOculta = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }

  return (
    <button
      type="button"
      onClick={onElegir}
      disabled={encontrada}
      data-par={carta.id}
      data-lado={lado}
      aria-label={
        visible
          ? esPalabra
            ? `Palabra en otomí: ${par.palabra}`
            : `Significado: ${par.significado}`
          : `Carta ${numero}, boca abajo`
      }
      className="relative aspect-square w-full [perspective:800px] disabled:cursor-default"
    >
      <span
        className="absolute inset-0 transition-transform duration-500"
        style={{ transformStyle: 'preserve-3d', transform: visible ? 'rotateY(180deg)' : 'none' }}
      >
        {/* Dorso: rombo, como los bordados */}
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center rounded-xl bg-bosque ring-2 ring-bosque-oscuro hover:bg-bosque-oscuro"
          style={caraOculta}
        >
          <span className="grid h-1/3 w-1/3 rotate-45 place-items-center rounded-sm border-4 border-maiz">
            <span className="h-1/3 w-1/3 bg-grana" />
          </span>
        </span>

        {/* Frente: la palabra en otomí o la imagen / su significado */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 grid place-items-center overflow-hidden rounded-xl p-1 text-center font-extrabold leading-tight break-words hyphens-auto ${
            esPalabra ? 'bg-maiz text-carbon' : 'bg-turquesa text-manta'
          } ${encontrada ? 'ring-4 ring-bosque' : 'ring-2 ring-carbon/10'}`}
          style={{ ...caraOculta, transform: 'rotateY(180deg)' }}
        >
          {!esPalabra && par.imagen ? (
            <img src={par.imagen} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className={tamanoDeTexto(texto)}>{texto}</span>
          )}
          {encontrada && <span className="absolute right-1 top-0.5 text-xs sm:text-sm">✓</span>}
        </span>
      </span>
    </button>
  )
}

export default function Memorama({ config, onTerminar }) {
  const [cartas] = useState(() => prepararCartas(config))
  const [volteadas, setVolteadas] = useState([]) // uids de las cartas que están a la vista (máx. 2)
  const [encontradas, setEncontradas] = useState([]) // ids de los pares ya encontrados
  const [intentos, setIntentos] = useState(0)
  const [mensaje, setMensaje] = useState(MENSAJE_INICIAL)
  const [terminado, setTerminado] = useState(false)
  const [tiempoAgotado, setTiempoAgotado] = useState(false)
  const finalizado = useRef(false)

  const totalPares = cartas.length / 2
  const segundos = config.segundos ?? null

  // Entrega la calificación (una sola vez)
  const entregar = ({ tiempo, pares, intentosHechos }) => {
    if (finalizado.current) return
    finalizado.current = true
    if (tiempo) {
      onTerminar({ puntaje: pares * 50, estrellas: 0, completado: false })
      return
    }
    const estrellas = intentosHechos <= totalPares + 4 ? 3 : intentosHechos <= totalPares * 2 ? 2 : 1
    onTerminar({ puntaje: Math.max(100, 1000 - (intentosHechos - totalPares) * 20), estrellas, completado: true })
  }

  const restantes = useCuentaRegresiva({
    segundos,
    activo: !terminado,
    alAgotar: () => {
      if (terminado) return
      setTerminado(true)
      setTiempoAgotado(true)
      entregar({ tiempo: true, pares: encontradas.length, intentosHechos: intentos })
    },
  })

  // Si las 2 cartas volteadas NO son pareja, se tapan otra vez después de un momento
  useEffect(() => {
    if (volteadas.length !== 2) return
    const [a, b] = volteadas.map((uid) => cartas.find((c) => c.uid === uid))
    if (a.id === b.id) return
    const espera = setTimeout(() => setVolteadas([]), 900)
    return () => clearTimeout(espera)
  }, [volteadas, cartas])

  const elegir = (carta) => {
    if (terminado || volteadas.length === 2 || volteadas.includes(carta.uid) || encontradas.includes(carta.id)) return
    const nuevas = [...volteadas, carta.uid]
    setVolteadas(nuevas)
    if (nuevas.length < 2) return

    const primera = cartas.find((c) => c.uid === nuevas[0])
    const intentosHechos = intentos + 1
    setIntentos(intentosHechos)

    if (primera.id !== carta.id) {
      setMensaje('No coinciden. Inténtalo de nuevo.')
      return
    }
    const nuevasEncontradas = [...encontradas, carta.id]
    setEncontradas(nuevasEncontradas)
    setVolteadas([])
    setMensaje(`¡Pareja encontrada! ${carta.par.palabra} significa ${carta.par.significado}.`)
    if (nuevasEncontradas.length === totalPares) {
      // Se detiene el reloj y se deja ver la última pareja un instante antes de mostrar el resultado
      setTerminado(true)
      setTimeout(() => entregar({ tiempo: false, pares: totalPares, intentosHechos }), 700)
    }
  }

  if (totalPares === 0) {
    return (
      <section aria-label="Memorama" className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-md">
        <p className="text-xl font-extrabold">Todavía no hay parejas para este nivel.</p>
        <p className="mt-2 text-carbon/70">Agrégalas en src/data/videojuegos/memorama.js.</p>
      </section>
    )
  }

  return (
    <section aria-label="Memorama" className="mx-auto max-w-2xl space-y-5">
      <BarraJuego
        datos={[
          { etiqueta: 'Intentos', valor: intentos },
          { etiqueta: 'Parejas', valor: `${encontradas.length}/${totalPares}` },
        ]}
        restantes={restantes}
        total={segundos}
      />

      {tiempoAgotado && (
        <p role="alert" className="rounded-xl bg-grana/10 px-4 py-3 text-center text-lg font-extrabold text-grana">
          ¡Se acabó el tiempo!
        </p>
      )}

      <div className="rounded-2xl bg-white p-3 shadow-md ring-1 ring-carbon/5 sm:p-6">
        <div
          className="grid gap-2 sm:gap-3"
          style={{ gridTemplateColumns: `repeat(${config.columnas}, minmax(0, 1fr))` }}
        >
          {cartas.map((carta, i) => (
            <Carta
              key={carta.uid}
              carta={carta}
              numero={i + 1}
              volteada={volteadas.includes(carta.uid)}
              encontrada={encontradas.includes(carta.id)}
              onElegir={() => elegir(carta)}
            />
          ))}
        </div>

        <p aria-live="polite" className="mt-4 min-h-7 text-center text-lg font-bold text-bosque-oscuro">
          {mensaje}
        </p>
      </div>
    </section>
  )
}
