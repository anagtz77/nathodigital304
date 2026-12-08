// =========================================================
// IniciarSesion.jsx — Página /iniciar-sesion
// =========================================================
 
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { mensajeDeError } from '../../api/axiosClient'
import TarjetaAuth, { Campo, MensajeError } from '../../components/auth/TarjetaAuth'
 
export default function IniciarSesion() {
  const { iniciarSesion } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde ?? '/videojuegos' // a dónde regresar después de entrar
 
  const [form, setForm] = useState({ usuario: '', password: '' })
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
 
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })
 
  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      await iniciarSesion(form)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(mensajeDeError(err))
    } finally {
      setEnviando(false)
    }
  }
 
  return (
    <TarjetaAuth titulo="Iniciar sesión" subtitulo="Entra para jugar y guardar tu avance.">
      <form onSubmit={enviar} className="space-y-4" noValidate>
        <MensajeError>{error}</MensajeError>
        <Campo id="usuario" etiqueta="Nombre de usuario" autoComplete="username" value={form.usuario} onChange={cambiar} />
        <Campo id="password" etiqueta="Contraseña" type="password" autoComplete="current-password" value={form.password} onChange={cambiar} />
        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded-full bg-bosque py-3 font-extrabold text-manta transition hover:bg-bosque-oscuro disabled:opacity-60"
        >
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p className="mt-6 text-center text-carbon/75">
        ¿No tienes cuenta?{' '}
        <Link to="/registro" state={location.state} className="font-bold text-grana underline-offset-4 hover:underline">
          Regístrate aquí
        </Link>
      </p>
    </TarjetaAuth>
  )
}
