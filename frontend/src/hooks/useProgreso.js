// =========================================================
// useProgreso.js — Hook para leer el progreso del jugador
//
//   const { progreso, cargando, error, recargar } = useProgreso()
//
//   progreso.juegos → [{ juego: 'trivia', niveles: [{ nivel, desbloqueado, completado, estrellas, ... }] }, ...]
//
// Si nadie inició sesión, no pide nada y progreso queda en null.
// =========================================================
 
import { useCallback, useEffect, useState } from 'react'
import { obtenerProgresoApi } from '../api/progresoApi'
import { mensajeDeError } from '../api/axiosClient'
import { useAuth } from '../context/AuthContext'
 
export default function useProgreso() {
  const { usuario } = useAuth()
  const [progreso, setProgreso] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
 
  const recargar = useCallback(async () => {
    if (!usuario) {
      setProgreso(null)
      return
    }
    setCargando(true)
    setError('')
    try {
      setProgreso(await obtenerProgresoApi())
    } catch (err) {
      setError(mensajeDeError(err))
    } finally {
      setCargando(false)
    }
  }, [usuario])
 
  useEffect(() => {
    recargar()
  }, [recargar])
 
  // Atajo: niveles de un juego →  nivelesDe('trivia')
  const nivelesDe = (clave) => progreso?.juegos.find((j) => j.juego === clave)?.niveles ?? []
 
  return { progreso, cargando, error, recargar, nivelesDe }
}