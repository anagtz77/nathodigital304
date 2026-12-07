// authApi.js — Registro e inicio de sesión
// (rutas de Django: backend/apps/usuarios/urls.py)
// =========================================================
 
import api from './axiosClient'
export const registrarApi = (datos) => api.post('/auth/registro/', datos).then((r) => r.data)
export const loginApi = (datos) => api.post('/auth/login/', datos).then((r) => r.data)
export const logoutApi = () => api.post('/auth/logout/')
export const yoApi = () => api.get('/auth/yo/').then((r) => r.data)
