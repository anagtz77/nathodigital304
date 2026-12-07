// =========================================================
// axiosClient.js — Una sola "puerta" para hablar con Django
// La dirección base vive en .env (VITE_API_URL).
// Si el jugador inició sesión, a CADA petición le agrega:
//   Authorization: Token <token>
// =========================================================
 
import axios from 'axios'
import { leerToken, borrarToken } from '../utils/tokenStorage'
 
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000, // 10 s: si Django no responde, se cancela la petición
  headers: { 'Content-Type': 'application/json' },
})
 
// Antes de enviar: agrega el token (si hay)
api.interceptors.request.use((config) => {
  const token = leerToken()
  if (token) config.headers.Authorization = `Token ${token}`
  return config
})
 
// Al recibir: si Django responde 401 (token vencido), se borra el token
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (error.response?.status === 401) borrarToken()
    return Promise.reject(error)
  },
)
 
// Convierte los errores de Django REST Framework en un texto legible
//   { usuario: ['Ese nombre de usuario ya está ocupado.'] } → 'Ese nombre de usuario ya está ocupado.'
export function mensajeDeError(error) {
  if (!error.response) return 'No se pudo conectar con el servidor. ¿Está encendido Django?'
  const datos = error.response.data
  if (typeof datos === 'string') return 'Ocurrió un error en el servidor.'
  if (datos?.detail) return datos.detail
  const primero = Object.values(datos ?? {})[0]
  if (Array.isArray(primero)) return primero[0]
  return 'Ocurrió un error. Intenta de nuevo.'
}
 
export default api
