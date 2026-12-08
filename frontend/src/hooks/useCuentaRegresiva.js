import { useEffect, useRef, useState } from 'react'

// =========================================================
// useCuentaRegresiva — Reloj de los juegos (cuenta hacia atrás)
//
//   const restantes = useCuentaRegresiva({
//     segundos: 30,          ← null = este nivel no tiene reloj (devuelve null)
//     activo: true,          ← false = el reloj se detiene (ej. ya respondió)
//     clave: indice,         ← si cambia, el reloj vuelve a empezar (ej. otra pregunta)
//     alAgotar: () => {...}, ← se llama UNA vez cuando llega a 0
//   })
//
// Devuelve los segundos que quedan (con decimales).
// Se calcula con la hora real, así que no se atrasa aunque la pestaña vaya lenta.
// =========================================================
export default function useCuentaRegresiva({ segundos, activo = true, clave = 0, alAgotar }) {
  const [estado, setEstado] = useState({ clave, restantes: segundos })

  // Siempre se llama la versión más nueva de alAgotar (así ve el estado actual del juego)
  const alAgotarRef = useRef(alAgotar)
  useEffect(() => {
    alAgotarRef.current = alAgotar
  })

  useEffect(() => {
    if (segundos === null || segundos === undefined || !activo) return
    const inicio = Date.now()
    let agotado = false
    const id = setInterval(() => {
      const restantes = Math.max(0, segundos - (Date.now() - inicio) / 1000)
      setEstado({ clave, restantes })
      if (restantes <= 0 && !agotado) {
        agotado = true
        clearInterval(id)
        alAgotarRef.current?.()
      }
    }, 200)
    return () => clearInterval(id)
  }, [segundos, activo, clave])

  if (segundos === null || segundos === undefined) return null
  // Si cambió la clave (otra pregunta), arranca otra vez desde el total
  return estado.clave === clave ? estado.restantes : segundos
}
