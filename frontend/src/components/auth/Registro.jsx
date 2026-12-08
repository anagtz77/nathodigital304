// =========================================================
// Registro.jsx — Página /registro
// Solo se piden los datos MÍNIMOS (privacidad de estudiantes):
// nombre, nombre de usuario y contraseña. Sin correo.
// =========================================================
 
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { mensajeDeError } from '../../api/axiosClient'
import TarjetaAuth, { Campo, MensajeError } from '../../components/auth/TarjetaAuth'
 
export default function Registro() {
  const { registrar } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde ?? '/videojuegos'
 
  const [form, setForm] = useState({ nombre: '', usuario: '', password: '', password2: '' })
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
 
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })
 
  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    // Validación rápida antes de molestar al servidor
    if (form.password !== form.password2) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setEnviando(true)
    try {
      await registrar(form)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(mensajeDeError(err))
    } finally {
      setEnviando(false)
    }
  }
 
  return (
    <TarjetaAuth titulo="Crear cuenta" subtitulo="Regístrate para jugar y guardar tu progreso en cada nivel.">
      <form onSubmit={enviar} className="space-y-4" noValidate>
        <MensajeError>{error}</MensajeError>
        <Campo id="nombre" etiqueta="¿Cómo te llamas?" autoComplete="given-name" value={form.nombre} onChange={cambiar} maxLength={60} />
        <Campo
          id="usuario"
          etiqueta="Nombre de usuario"
          ayuda="De 3 a 30 letras sin acentos, números, punto o guion bajo."
          autoComplete="username"
          value={form.usuario}
          onChange={cambiar}
        />
        <Campo
          id="password"
          etiqueta="Contraseña"
          type="password"
          ayuda="Mínimo 6 caracteres y que no sean solo números."
          autoComplete="new-password"
          value={form.password}
          onChange={cambiar}
        />
        <Campo id="password2" etiqueta="Repite tu contraseña" type="password" autoComplete="new-password" value={form.password2} onChange={cambiar} />
        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded-full bg-bosque py-3 font-extrabold text-manta transition hover:bg-bosque-oscuro disabled:opacity-60"
        >
          {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
      <p className="mt-6 text-center text-carbon/75">
        ¿Ya tienes cuenta?{' '}
        <Link to="/iniciar-sesion" state={location.state} className="font-bold text-grana underline-offset-4 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </TarjetaAuth>
  )
}
