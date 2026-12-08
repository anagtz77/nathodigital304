// =========================================================
// barajar.js — Mezclar listas al azar (algoritmo Fisher–Yates)
// Lo usan los 3 juegos para que cada partida sea distinta.
// =========================================================

export function barajar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

// Toma `cantidad` elementos al azar (sin repetir)
export function tomarAlAzar(lista, cantidad) {
  return barajar(lista).slice(0, cantidad)
}
