// =========================================================
// tokenStorage.js — Guardar / leer / borrar el token de sesión
// Se usa localStorage para que la sesión siga abierta aunque
// se cierre la pestaña. Va dentro de try/catch porque en
// algunos navegadores (modo privado) localStorage falla.
// =========================================================
 
const CLAVE = 'natho_token'
 
export function leerToken() {
  try {
    return localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}
 
export function guardarToken(token) {
  try {
    localStorage.setItem(CLAVE, token)
  } catch {
    // si no se puede guardar, la sesión dura solo mientras la página esté abierta
  }
}
 
export function borrarToken() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // nada que hacer
  }
}
