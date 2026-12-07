// =========================================================
// ResultadoNivel.jsx — Ventana que aparece al terminar un nivel
// 1. Guarda el resultado en Django (POST /api/progreso/)
// 2. Muestra estrellas, puntaje y si se desbloqueó un nivel
// 3. Botones: Volver a jugar · Siguiente nivel · Elegir otro juego
//
// EQUIPO 2: NO necesitan tocar este archivo. Su juego solo llama
//   onTerminar({ puntaje, estrellas, completado })
// y esta ventana se encarga del resto.
// =========================================================

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { guardarProgresoApi } from '../../api/progresoApi'
import { mensajeDeError } from '../../api/axiosClient'
import { NOMBRES_NIVEL } from '../../data/videojuegos/juegos'
import Estrellas from '../ui/Estrellas'

export default function ResultadoNivel({ juego, nivel, resultado, onReintentar }) {
  const [estado, setEstado] = useState('guardando') // guardando | guardado | error
  const [error, setError] = useState('')
  const [nivelNuevo, setNivelNuevo] = useState(null)
  const yaGuardo = useRef(false) // evita guardar dos veces (React StrictMode ejecuta los efectos 2 veces en desarrollo)
  const botonPrincipal = useRef(null)

  const guardar = async () => {
    setEstado('guardando')
    try {
      const r = await guardarProgresoApi({ juego: juego.clave, nivel, ...resultado })
      setNivelNuevo(r.nivel_desbloqueado)
      setEstado('guardado')
    } catch (err) {
      setError(mensajeDeError(err))
      setEstado('error')
    }
  }

  useEffect(() => {
    if (yaGuardo.current) return
    yaGuardo.current = true
    guardar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Lleva el foco a la ventana para quien navega con teclado
  useEffect(() => {
    botonPrincipal.current?.focus()
  }, [estado])

  const { completado, estrellas, puntaje } = resultado
  const haySiguiente = completado && nivel < 3

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-carbon/60 p-4" role="dialog" aria-modal="true" aria-labelledby="titulo-resultado">
      <div className="w-full max-w-md rounded-2xl bg-manta p-8 text-center shadow-2xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-barro">
          {juego.nombre} · {NOMBRES_NIVEL[nivel]}
        </p>
        <h2 id="titulo-resultado" className="mt-2 text-4xl font-extrabold">
          {completado ? '¡Nivel completado!' : '¡Casi lo logras!'}
        </h2>

        <div className="mt-5">
          <Estrellas cantidad={estrellas} grande />
        </div>
        <p className="mt-3 text-lg">
          Puntaje: <strong>{puntaje}</strong>
        </p>

        {/* Estado del guardado */}
        <div className="mt-5 min-h-12" aria-live="polite">
          {estado === 'guardando' && <p className="font-semibold text-carbon/70">Guardando tu progreso…</p>}
          {estado === 'guardado' && (
            <p className="font-bold text-bosque">
              ✓ Progreso guardado
              {nivelNuevo && <span className="block text-grana">🔓 ¡Desbloqueaste el nivel {NOMBRES_NIVEL[nivelNuevo]}!</span>}
            </p>
          )}
          {estado === 'error' && (
            <p className="font-semibold text-grana">
              No se pudo guardar: {error}{' '}
              <button type="button" onClick={guardar} className="underline">
                Reintentar
              </button>
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {haySiguiente && estado === 'guardado' && (
            <Link
              ref={botonPrincipal}
              to={`/videojuegos/${juego.clave}/nivel/${nivel + 1}`}
              className="rounded-full bg-bosque py-3 font-extrabold text-manta hover:bg-bosque-oscuro"
            >
              Siguiente nivel →
            </Link>
          )}
          <button
            type="button"
            ref={haySiguiente && estado === 'guardado' ? undefined : botonPrincipal}
            onClick={onReintentar}
            className="rounded-full bg-maiz py-3 font-extrabold text-carbon hover:bg-maiz/80"
          >
            Volver a jugar
          </button>
          <Link to="/videojuegos" className="py-2 font-bold text-grana underline-offset-4 hover:underline">
            Elegir otro juego
          </Link>
        </div>
      </div>
    </div>
  )
}
