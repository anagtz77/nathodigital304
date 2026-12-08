// =========================================================
// JugarNivel.jsx — Página /videojuegos/:juego/nivel/:nivel
// (Solo con sesión iniciada: está dentro de <RutaProtegida/> en App.jsx)
//
// 1. Revisa que el juego exista y que el nivel esté desbloqueado.
// 2. Dibuja la barra superior (juego, nivel, volver).
// 3. Carga el componente del juego (Trivia, Ahorcado o Memorama)
//    que programa el EQUIPO 2 en components/videojuegos/equipo2/
// 4. Cuando el juego llama onTerminar(...), muestra <ResultadoNivel/>
//    que guarda el progreso en Django.
// =========================================================

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarJuego, NOMBRES_NIVEL } from '../../data/videojuegos/juegos'
import { obtenerProgresoJuegoApi } from '../../api/progresoApi'
import { mensajeDeError } from '../../api/axiosClient'
import ResultadoNivel from '../../components/videojuegos/ResultadoNivel'
import Cargando from '../../components/ui/Cargando'
import Trivia from '../../components/videojuegos/equipo2/Trivia'
import Ahorcado from '../../components/videojuegos/equipo2/Ahorcado'
import Memorama from '../../components/videojuegos/equipo2/Memorama'

// Qué componente corresponde a cada juego
const COMPONENTES = { trivia: Trivia, ahorcado: Ahorcado, memorama: Memorama }

export default function JugarNivel() {
  const { juego: clave, nivel: nivelTexto } = useParams()
  const juego = buscarJuego(clave)
  const nivel = Number(nivelTexto)

  const [permitido, setPermitido] = useState(null) // null = revisando
  const [error, setError] = useState('')
  const [resultado, setResultado] = useState(null) // { clave, nivel, datos } → el resultado y DÓNDE se obtuvo
  const [partida, setPartida] = useState(0) // al cambiar, el juego se reinicia desde cero

  const valido = juego && [1, 2, 3].includes(nivel)

  // Revisar con Django si este nivel ya está desbloqueado
  useEffect(() => {
    if (!valido) return
    setPermitido(null)
    setResultado(null)
    obtenerProgresoJuegoApi(clave)
      .then((r) => setPermitido(r.niveles.find((n) => n.nivel === nivel)?.desbloqueado ?? false))
      .catch((err) => setError(mensajeDeError(err)))
  }, [clave, nivel, valido])

  if (!valido) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Ese juego o nivel no existe</h1>
        <Link to="/videojuegos" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">
          Volver a los juegos
        </Link>
      </section>
    )
  }
  if (error) return <p className="py-24 text-center font-bold text-grana">{error}</p>
  if (permitido === null) return <Cargando />

  if (!permitido) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-5xl" aria-hidden="true">🔒</p>
        <h1 className="mt-4 text-3xl font-extrabold">Nivel bloqueado</h1>
        <p className="mt-3 text-carbon/75">
          Completa el nivel {NOMBRES_NIVEL[nivel - 1]} de {juego.nombre} para desbloquear este nivel.
        </p>
        <Link to="/videojuegos" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-bold text-manta">
          Volver a los juegos
        </Link>
      </section>
    )
  }

  const Juego = COMPONENTES[clave]

  // CORRECCIÓN al manual: el resultado se guarda junto con el juego y nivel donde se obtuvo.
  // Sin esto, al pulsar "Siguiente nivel →" la ventana se montaba un instante con el resultado
  // del nivel ANTERIOR y lo guardaba en el nivel nuevo (lo marcaba completado sin jugarlo).
  const terminar = (datos) => setResultado({ clave, nivel, datos })
  const resultadoActual = resultado?.clave === clave && resultado?.nivel === nivel ? resultado.datos : null

  const reintentar = () => {
    setResultado(null)
    setPartida((p) => p + 1)
  }

  return (
    <>
      {/* Barra del juego */}
      <div className="border-b border-carbon/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <Link to="/videojuegos" className="text-sm font-bold text-grana hover:underline">
              ← Juegos
            </Link>
            <h1 className="text-3xl font-extrabold">{juego.nombre}</h1>
          </div>
          <span className={`rounded-full px-4 py-1.5 text-sm font-extrabold text-manta ${juego.color}`}>
            Nivel {NOMBRES_NIVEL[nivel]}
          </span>
        </div>
      </div>

      {/* El juego del EQUIPO 2 */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Juego key={`${nivel}-${partida}`} nivel={nivel} config={juego.niveles[nivel]} onTerminar={terminar} />
      </div>

      {resultadoActual && (
        <ResultadoNivel key={`r-${nivel}-${partida}`} juego={juego} nivel={nivel} resultado={resultadoActual} onReintentar={reintentar} />
      )}
    </>
  )
}
