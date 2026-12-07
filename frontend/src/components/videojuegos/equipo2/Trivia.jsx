// =========================================================
// Trivia.jsx — Juego de preguntas y respuestas (EQUIPO 2)
// Un solo componente sirve para los 3 niveles.
//
// PROPS (ya se las manda pages/videojuegos/JugarNivel.jsx):
//   nivel       → 1, 2 o 3
//   config      → lo que cambia en cada nivel (data/videojuegos/juegos.js → 'trivia')
//   onTerminar  → se llama UNA SOLA VEZ al terminar el nivel:
//                   onTerminar({ puntaje: 800, estrellas: 2, completado: true })
//                 Eso abre la ventana de resultado y GUARDA el progreso.
//
// REGLAS QUE REVISA DJANGO (si no se cumplen, no se guarda):
//   completado: true → estrellas de 1 a 3 · completado: false → estrellas en 0
//   puntaje: número entero de 0 a 100000
//
// CÓMO FUNCIONA:
//   - Cada partida toma al azar config.preguntas preguntas del nivel (trivia.js).
//   - Las opciones se mezclan; en el nivel Fácil se muestran solo config.opciones (3).
//   - Con reloj (config.segundosPorPregunta): si se acaba el tiempo cuenta como fallo.
//   - Al responder se marca verde/rojo y sale el dato cultural; luego "Siguiente".
//
// CÓMO CALIFICA:
//   Estrellas por % de aciertos: 100% → 3 · 80% o más → 2 · 60% o más → 1 · menos → 0 (no completado)
//   Puntaje: 100 por acierto (+ 1 por cada segundo que sobró en niveles con reloj)
//
// CONTENIDO: src/data/videojuegos/trivia.js
// =========================================================

import { useEffect, useRef, useState } from 'react'
import { PREGUNTAS_TRIVIA } from '../../../data/videojuegos/trivia'
import { barajar, tomarAlAzar } from '../../../utils/barajar'
import useCuentaRegresiva from '../../../hooks/useCuentaRegresiva'
import BarraJuego from './BarraJuego'

const LETRAS = ['A', 'B', 'C', 'D']

// Arma la partida: N preguntas del nivel, cada una con sus opciones ya mezcladas
function prepararPartida(nivel, config) {
  const delNivel = PREGUNTAS_TRIVIA.filter((p) => p.nivel === nivel && Number.isInteger(p.correcta))
  return tomarAlAzar(delNivel, config.preguntas).map((p) => {
    // Si la pregunta trae más opciones de las que pide el nivel, se queda la correcta + algunas incorrectas
    const incorrectas = tomarAlAzar(
      p.opciones.filter((_, i) => i !== p.correcta),
      config.opciones - 1,
    )
    const opciones = barajar([
      { texto: p.opciones[p.correcta], correcta: true },
      ...incorrectas.map((texto) => ({ texto, correcta: false })),
    ])
    return { ...p, opciones }
  })
}

// 100% → 3 · 80% o más → 2 · 60% o más → 1 · menos → 0
function estrellasPorAciertos(aciertos, total) {
  if (aciertos === total) return 3
  if (aciertos * 100 >= total * 80) return 2
  if (aciertos * 100 >= total * 60) return 1
  return 0
}

export default function Trivia({ nivel, config, onTerminar }) {
  const [preguntas] = useState(() => prepararPartida(nivel, config))
  const [indice, setIndice] = useState(0)
  // null = todavía no responde · -1 = se acabó el tiempo · 0, 1, 2… = posición de la opción elegida
  const [eleccion, setEleccion] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [terminado, setTerminado] = useState(false)
  const botonSiguiente = useRef(null)

  const total = preguntas.length
  const pregunta = preguntas[indice]
  const respondida = eleccion !== null
  const segundos = config.segundosPorPregunta ?? null

  const restantes = useCuentaRegresiva({
    segundos,
    activo: !respondida && !terminado,
    clave: indice,
    alAgotar: () => responder(-1),
  })

  const responder = (i) => {
    if (respondida || terminado || !pregunta) return
    setEleccion(i)
    if (i >= 0 && pregunta.opciones[i].correcta) {
      setAciertos((a) => a + 1)
      setPuntos((p) => p + 100 + (segundos ? Math.floor(restantes ?? 0) : 0))
    }
  }

  const siguiente = () => {
    if (indice + 1 < total) {
      setIndice(indice + 1)
      setEleccion(null)
      return
    }
    if (terminado) return
    setTerminado(true)
    const estrellas = estrellasPorAciertos(aciertos, total)
    onTerminar({ puntaje: puntos, estrellas, completado: estrellas > 0 })
  }

  // Al responder, el foco pasa al botón "Siguiente" (se usa con teclado y lo lee el lector de pantalla)
  useEffect(() => {
    if (respondida) botonSiguiente.current?.focus()
  }, [respondida])

  // Teclas 1, 2, 3, 4 para elegir una opción
  useEffect(() => {
    const alPulsar = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !pregunta) return
      const n = Number(e.key)
      if (n >= 1 && n <= pregunta.opciones.length) responder(n - 1)
    }
    window.addEventListener('keydown', alPulsar)
    return () => window.removeEventListener('keydown', alPulsar)
  })

  if (!pregunta) {
    return (
      <section aria-label="Trivia" className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-md">
        <p className="text-xl font-extrabold">Todavía no hay preguntas para este nivel.</p>
        <p className="mt-2 text-carbon/70">Agrégalas en src/data/videojuegos/trivia.js.</p>
      </section>
    )
  }

  const acerto = respondida && eleccion >= 0 && pregunta.opciones[eleccion].correcta
  const ultima = indice + 1 === total

  return (
    <section aria-label="Trivia" className="mx-auto max-w-3xl space-y-5">
      <BarraJuego
        datos={[
          { etiqueta: 'Pregunta', valor: `${indice + 1}/${total}` },
          { etiqueta: 'Aciertos', valor: aciertos },
        ]}
        restantes={restantes}
        total={segundos}
      />

      <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-carbon/5 sm:p-8">
        <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">{pregunta.pregunta}</h2>

        {pregunta.imagen && (
          <img src={pregunta.imagen} alt="" className="mx-auto mt-5 max-h-52 rounded-xl object-contain" />
        )}

        <ul className="mt-6 grid gap-3" aria-label="Opciones de respuesta">
          {pregunta.opciones.map((op, i) => {
            const elegida = eleccion === i
            let estilo = 'bg-manta text-carbon ring-bosque/25 hover:bg-white hover:ring-bosque'
            if (respondida && op.correcta) estilo = 'bg-bosque text-manta ring-bosque'
            else if (respondida && elegida) estilo = 'bg-grana text-manta ring-grana'
            else if (respondida) estilo = 'bg-manta text-carbon/50 ring-carbon/10'

            return (
              <li key={op.texto}>
                <button
                  type="button"
                  disabled={respondida}
                  onClick={() => responder(i)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-lg font-bold ring-2 transition disabled:cursor-default ${estilo}`}
                >
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 rotate-45 place-items-center rounded-md bg-maiz text-carbon"
                  >
                    <span className="-rotate-45 font-extrabold">{LETRAS[i]}</span>
                  </span>
                  <span className="flex-1">{op.texto}</span>
                  {respondida && op.correcta && (
                    <>
                      <span aria-hidden="true" className="text-2xl">✓</span>
                      <span className="sr-only">(respuesta correcta)</span>
                    </>
                  )}
                  {respondida && elegida && !op.correcta && (
                    <>
                      <span aria-hidden="true" className="text-2xl">✕</span>
                      <span className="sr-only">(tu respuesta, incorrecta)</span>
                    </>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <div aria-live="polite">
          {respondida && (
            <div className="mt-6 space-y-4">
              <p className={`text-xl font-extrabold ${acerto ? 'text-bosque' : 'text-grana'}`}>
                {eleccion === -1
                  ? '¡Se acabó el tiempo!'
                  : acerto
                    ? '¡Correcto!'
                    : 'Esa no era la respuesta.'}
              </p>
              <div className="rounded-xl border-l-4 border-maiz bg-maiz/15 p-4">
                <p className="font-extrabold text-barro">Dato cultural</p>
                <p className="mt-1 text-carbon/90">{pregunta.dato}</p>
              </div>
              <button
                ref={botonSiguiente}
                type="button"
                onClick={siguiente}
                className="rounded-full bg-bosque px-6 py-3 font-extrabold text-manta hover:bg-bosque-oscuro"
              >
                {ultima ? 'Ver resultado' : 'Siguiente pregunta'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
