// =========================================================
// progresoApi.js — Progreso de los juegos
// (rutas de Django: backend/apps/progreso/urls.py)
// =========================================================
 
import api from './axiosClient'
 
// Resumen de los 3 juegos × 3 niveles
export const obtenerProgresoApi = () => api.get('/progreso/').then((r) => r.data)
 
// Resumen de un solo juego: 'trivia' | 'ahorcado' | 'memorama'
export const obtenerProgresoJuegoApi = (juego) => api.get(`/progreso/${juego}/`).then((r) => r.data)
 
// Guardar el resultado de un nivel
//   { juego: 'trivia', nivel: 1, puntaje: 800, estrellas: 2, completado: true }
export const guardarProgresoApi = (resultado) => api.post('/progreso/', resultado).then((r) => r.data)
