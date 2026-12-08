// =========================================================
// Ahorcado.jsx — Adivinar la palabra letra por letra (EQUIPO 2)
// Un solo componente sirve para los 3 niveles.
//
// PROPS (ya se las manda pages/videojuegos/JugarNivel.jsx):
//   nivel       → 1, 2 o 3
//   config      → lo que cambia en cada nivel (data/videojuegos/juegos.js → 'ahorcado')
//   onTerminar  → se llama UNA SOLA VEZ al terminar el nivel:
//                   onTerminar({ puntaje: 800, estrellas: 2, completado: true })
//                 Eso abre la ventana de resultado y GUARDA el progreso.
//
// REGLAS QUE REVISA DJANGO (si no se cumplen, no se guarda):
//   completado: true → estrellas de 1 a 3 · completado: false → estrellas en 0
//   puntaje: número entero de 0 a 100000
//
// CÓMO FUNCIONA:
//   - Cada partida toma al azar config.palabras palabras del nivel (ahorcado.js).
//   - config.intentos = errores permitidos POR PALABRA. El maguey tiene una penca por
//     intento y pierde una con cada error. Al quedarse sin pencas, se pierde esa palabra.
//   - Se juega con el teclado en pantalla (TECLADO_AHORCADO) o con el teclado de la computadora.
//   - config.mostrarPista / config.mostrarImagen controlan la ayuda de cada nivel.
//   - config.segundos (solo nivel 3): reloj para TODA la partida. Al acabarse, las palabras
//     que faltan cuentan como no adivinadas.
//   - Al terminar cada palabra se muestra su significado en español.
//
// CÓMO CALIFICA:
//   Estrellas: 3 = adivinó todas usando como máximo la mitad de los intentos (en total)
//              2 = adivinó todas · 1 = al menos la mitad · 0 = menos (no completado)
//   Puntaje: 200 por palabra adivinada + 20 por cada intento que sobró
//   Letras como A̱ son 2 caracteres: por eso la palabra NO se separa con split('')
//   sino con una expresión que junta la letra con su marca (separarLetras).
//
// CONTENIDO: src/data/videojuegos/ahorcado.js
// =========================================================

import { useEffect, useRef, useState } from 'react'
import { PALABRAS_AHORCADO, TECLADO_AHORCADO } from '../../../data/videojuegos/ahorcado'
import { tomarAlAzar } from '../../../utils/barajar'
import useCuentaRegresiva from '../../../hooks/useCuentaRegresiva'
import BarraJuego from './BarraJuego'

// Todas las teclas del juego (normalizadas para comparar bien letras como Ä o A̱)
const TECLAS = new Set(TECLADO_AHORCADO.flat().map((t) => t.normalize('NFC')))

// Separa una palabra en letras SIN romper las que llevan marca (A̱, E̱, O̱…)
const separarLetras = (palabra) => palabra.normalize('NFC').match(/\P{M}\p{M}*/gu) ?? []

function prepararPalabras(nivel, config) {
  return tomarAlAzar(
    PALABRAS_AHORCADO.filter((p) => p.nivel === nivel),
    config.palabras,
  ).map((p) => ({ ...p, letras: separarLetras(p.palabra) }))
}

// ---------------------------------------------------------
// El dibujo: un maguey con una penca por intento.
// Con cada error se cae una penca (primero las de las orillas).
// ---------------------------------------------------------
function Maguey({ total, perdidas }) {
  const pencas = Array.from({ length: total }, (_, i) => {
    const angulo = total === 1 ? 0 : -76 + (152 / (total - 1)) * i
    return { i, angulo, largo: 132 - Math.abs(angulo) * 0.5 }
  })
  const ordenDeCaida = [...pencas]
    .sort((a, b) => Math.abs(b.angulo) - Math.abs(a.angulo) || a.i - b.i)
    .map((p) => p.i)

  return (
    <svg
      viewBox="0 0 260 215"
      role="img"
      aria-label={`Maguey con ${total - perdidas} de ${total} pencas`}
      className="mx-auto w-full max-w-[17rem] overflow-visible"
    >
      <ellipse cx="130" cy="188" rx="100" ry="12" className="fill-barro/70" />
      {pencas.map(({ i, angulo, largo }) => {
        const perdida = ordenDeCaida.indexOf(i) < perdidas
        const giro = perdida ? angulo + (angulo < 0 ? -32 : 32) : angulo
        const ancho = 15
        const forma =
          `M0 0 C ${-ancho} ${-largo * 0.3}, ${-ancho * 0.8} ${-largo * 0.75}, 0 ${-largo} ` +
          `C ${ancho * 0.8} ${-largo * 0.75}, ${ancho} ${-largo * 0.3}, 0 0 Z`
        return (
          <g
            key={i}
            style={{
              transform: `translate(130px, 182px) rotate(${giro}deg)`,
              opacity: perdida ? 0.2 : 1,
              transition: 'transform 0.6s ease, opacity 0.6s ease',
            }}
          >
            <path
              d={forma}
              strokeWidth="2"
              className={`transition-colors duration-500 ${perdida ? 'fill-carbon/40 stroke-carbon/30' : 'fill-bosque stroke-manta'}`}
            />
            <path d={`M0 -8 L0 ${-largo * 0.85}`} strokeWidth="2" fill="none" className="stroke-manta/40" />
            <path d={`M-3 ${-largo + 9} L0 ${-largo - 7} L3 ${-largo + 9} Z`} className="fill-barro" />
          </g>
        )
      })}
      <circle cx="130" cy="182" r="15" className="fill-maiz" />
      <circle cx="130" cy="182" r="6" className="fill-barro/50" />
    </svg>
  )
}

export default function Ahorcado({ nivel, config, onTerminar }) {
  const [palabras] = useState(() => prepararPalabras(nivel, config))
  const [indice, setIndice] = useState(0)
  const [usadas, setUsadas] = useState([]) // letras ya probadas en la palabra actual
  const [resultados, setResultados] = useState([]) // una entrada por palabra ya resuelta: { adivinada, errores }
  const [terminado, setTerminado] = useState(false)
  const [tiempoAgotado, setTiempoAgotado] = useState(false)
  const finalizado = useRef(false)
  const botonSiguiente = useRef(null)

  const total = palabras.length
  const actual = palabras[indice]
  const letras = actual?.letras ?? []
  const segundos = config.segundos ?? null

  // Lo que se deduce de las letras probadas
  const errores = usadas.filter((l) => !letras.includes(l)).length
  const visible = (l) => usadas.includes(l) || !TECLAS.has(l) // lo que no está en el teclado (guion, espacio) se muestra solo
  const completa = letras.length > 0 && letras.every(visible)
  const perdida = !completa && errores >= config.intentos
  const resuelta = completa || perdida

  const adivinadasHasta = resultados.filter((r) => r.adivinada).length

  // ---- Calificación y fin del nivel ----
  const terminar = (lista) => {
    if (finalizado.current) return
    finalizado.current = true
    setTerminado(true)
    const acertadas = lista.filter((r) => r.adivinada)
    const sobrantes = acertadas.reduce((suma, r) => suma + (config.intentos - r.errores), 0)
    const erroresTotales = lista.reduce((suma, r) => suma + r.errores, 0)
    const completado = acertadas.length >= Math.ceil(total / 2)
    let estrellas = 0
    if (acertadas.length === total) {
      estrellas = erroresTotales <= Math.floor((total * config.intentos) / 2) ? 3 : 2
    } else if (completado) {
      estrellas = 1
    }
    onTerminar({ puntaje: acertadas.length * 200 + sobrantes * 20, estrellas, completado })
  }

  const restantes = useCuentaRegresiva({
    segundos,
    activo: !terminado,
    alAgotar: () => {
      if (terminado) return
      setTiempoAgotado(true)
      // La palabra en curso cuenta solo si ya estaba resuelta; las que faltan, no
      terminar([...resultados, { adivinada: completa, errores }])
    },
  })

  const probar = (letra) => {
    if (resuelta || terminado || usadas.includes(letra)) return
    setUsadas([...usadas, letra])
  }

  const siguiente = () => {
    if (!resuelta || terminado) return
    const lista = [...resultados, { adivinada: completa, errores }]
    if (indice + 1 < total) {
      setResultados(lista)
      setIndice(indice + 1)
      setUsadas([])
      return
    }
    terminar(lista)
  }

  const escuchar = () => {
    if (actual?.audio) new Audio(actual.audio).play().catch(() => {})
  }

  // Al resolver una palabra, el foco pasa a "Siguiente"
  useEffect(() => {
    if (resuelta) botonSiguiente.current?.focus()
  }, [resuelta])

  // Teclado de la computadora (A–Z, Ñ y las demás letras del teclado en pantalla)
  useEffect(() => {
    const alPulsar = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.key.length > 2) return
      const mayus = e.key.toUpperCase().normalize('NFC')
      // si escribe una letra con tilde (Á), se usa la letra base (A): las palabras no llevan tilde
      const letra = TECLAS.has(mayus) ? mayus : mayus.normalize('NFD').replace(/\p{M}/gu, '')
      if (TECLAS.has(letra)) probar(letra)
    }
    window.addEventListener('keydown', alPulsar)
    return () => window.removeEventListener('keydown', alPulsar)
  })

  if (!actual) {
    return (
      <section aria-label="Ahorcado" className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-md">
        <p className="text-xl font-extrabold">Todavía no hay palabras para este nivel.</p>
        <p className="mt-2 text-carbon/70">Agrégalas en src/data/videojuegos/ahorcado.js.</p>
      </section>
    )
  }

  const patron = letras.map((l) => (visible(l) || resuelta ? l : 'letra oculta')).join(', ')
  const ultima = indice + 1 === total

  return (
    <section aria-label="Ahorcado" className="mx-auto max-w-4xl space-y-5">
      <BarraJuego
        datos={[
          { etiqueta: 'Palabra', valor: `${indice + 1}/${total}` },
          { etiqueta: 'Intentos restantes', valor: Math.max(0, config.intentos - errores) },
          { etiqueta: 'Adivinadas', valor: adivinadasHasta + (completa ? 1 : 0) },
        ]}
        restantes={restantes}
        total={segundos}
      />

      {tiempoAgotado && (
        <p role="alert" className="rounded-xl bg-grana/10 px-4 py-3 text-center text-lg font-extrabold text-grana">
          ¡Se acabó el tiempo!
        </p>
      )}

      <div className="grid items-center gap-6 rounded-2xl bg-white p-6 shadow-md ring-1 ring-carbon/5 sm:p-8 md:grid-cols-[15rem_1fr]">
        <Maguey total={config.intentos} perdidas={Math.min(errores, config.intentos)} />

        <div className="space-y-6">
          {config.mostrarPista && actual.pista && (
            <p className="rounded-xl bg-turquesa/10 px-4 py-3 text-lg">
              <span className="font-extrabold text-turquesa">Pista: </span>
              {actual.pista}
            </p>
          )}

          {config.mostrarImagen && actual.imagen && (
            <img src={actual.imagen} alt="Imagen de ayuda para adivinar la palabra" className="mx-auto max-h-36 rounded-xl object-contain" />
          )}

          {actual.audio && (
            <button
              type="button"
              onClick={escuchar}
              className="rounded-full bg-turquesa px-4 py-2 font-extrabold text-manta hover:bg-turquesa/85"
            >
              🔊 Escuchar la palabra
            </button>
          )}

          <ul
            aria-label={`Palabra de ${letras.length} letras: ${patron}`}
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
          >
            {letras.map((l, i) => {
              const mostrar = visible(l) || resuelta
              const fallida = perdida && !visible(l)
              return (
                <li
                  key={i}
                  className={`grid h-12 min-w-8 place-items-center border-b-4 px-1 text-3xl font-extrabold sm:h-14 sm:min-w-10 ${
                    fallida ? 'border-grana text-grana' : 'border-bosque text-bosque-oscuro'
                  }`}
                >
                  <span aria-hidden="true">{mostrar ? l : ''}</span>
                </li>
              )
            })}
          </ul>

          {resuelta ? (
            <div aria-live="polite" className="space-y-4">
              <div className="rounded-xl border-l-4 border-maiz bg-maiz/15 p-4">
                <p className={`text-xl font-extrabold ${completa ? 'text-bosque' : 'text-grana'}`}>
                  {completa ? '¡Muy bien, adivinaste la palabra!' : 'Se acabaron los intentos.'}
                </p>
                <p className="mt-1 text-lg">
                  La palabra era <strong className="text-bosque-oscuro">{actual.significado}</strong>.
                </p>
                {actual.pista && !config.mostrarPista && <p className="mt-1 text-carbon/80">{actual.pista}</p>}
              </div>
              <button
                ref={botonSiguiente}
                type="button"
                onClick={siguiente}
                className="rounded-full bg-bosque px-6 py-3 font-extrabold text-manta hover:bg-bosque-oscuro"
              >
                {ultima ? 'Ver resultado' : 'Siguiente palabra'}
              </button>
            </div>
          ) : (
            <div className="space-y-1" role="group" aria-label="Teclado">
              {TECLADO_AHORCADO.map((fila, r) => (
                <div key={r} className="flex flex-wrap justify-center gap-1">
                  {fila.map((tecla) => {
                    const t = tecla.normalize('NFC')
                    const usada = usadas.includes(t)
                    const acierto = usada && letras.includes(t)
                    let estilo = 'bg-white text-bosque-oscuro ring-bosque/25 hover:ring-bosque'
                    if (acierto) estilo = 'bg-bosque text-manta ring-bosque'
                    else if (usada) estilo = 'bg-carbon/10 text-carbon/40 line-through ring-carbon/10'
                    return (
                      <button
                        key={tecla}
                        type="button"
                        disabled={usada || terminado}
                        onClick={() => probar(t)}
                        className={`h-11 min-w-9 rounded-lg px-1.5 text-lg font-extrabold ring-2 transition disabled:cursor-default ${estilo}`}
                      >
                        {tecla}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
