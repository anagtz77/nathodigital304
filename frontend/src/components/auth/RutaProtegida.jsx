// =========================================================
// RutaProtegida.jsx — Páginas que piden sesión iniciada
// Si nadie inició sesión, manda a "Iniciar sesión" y recuerda
// a qué página quería ir (state.desde) para regresarlo ahí.
// =========================================================
 
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Cargando from '../ui/Cargando'
 
export default function RutaProtegida() {
  const { usuario, cargando } = useAuth()
  const location = useLocation()
 
  if (cargando) return <Cargando />
  if (!usuario) return <Navigate to="/iniciar-sesion" replace state={{ desde: location.pathname }} />
 
  return <Outlet />
}
