// =========================================================
// AuthContext.jsx — "Quién inició sesión", disponible en TODA la app
//
//   const { usuario, cargando, registrar, iniciarSesion, cerrarSesion } = useAuth()
//
//   usuario  → null si nadie inició sesión · { id, usuario, nombre } si ya entró
//   cargando → true mientras se revisa si había una sesión guardada
// =========================================================
 
import { createContext, useContext, useEffect, useState } from 'react'
import { loginApi, logoutApi, registrarApi, yoApi } from '../api/authApi'
import { borrarToken, guardarToken, leerToken } from '../utils/tokenStorage'
 
const AuthContext = createContext(null)
 
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
 
  // Al abrir la página: si hay un token guardado, preguntamos a Django de quién es
  useEffect(() => {
    if (!leerToken()) {
      setCargando(false)
      return
    }
    yoApi()
      .then(setUsuario)
      .catch(() => borrarToken()) // token vencido o inválido
      .finally(() => setCargando(false))
  }, [])
 
  // Registro e inicio de sesión responden lo mismo: { token, usuario }
  const entrar = ({ token, usuario }) => {
    guardarToken(token)
    setUsuario(usuario)
    return usuario
  }
 
  const registrar = async (datos) => entrar(await registrarApi(datos))
  const iniciarSesion = async (datos) => entrar(await loginApi(datos))
 
  const cerrarSesion = async () => {
    try {
      await logoutApi()
    } catch {
      // aunque falle el servidor, la sesión se cierra en el navegador
    }
    borrarToken()
    setUsuario(null)
  }
 
  return (
    <AuthContext.Provider value={{ usuario, cargando, registrar, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}
 
// Atajo para usar el contexto en cualquier componente
export function useAuth() {
  return useContext(AuthContext)
}
