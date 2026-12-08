// App.jsx — Rutas de toda la plataforma Ñätho Digital
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Inicio from './pages/Inicio'
import EnConstruccion from './components/ui/EnConstruccion'
import RutaProtegida from './components/auth/RutaProtegida'

// Sesión (Equipo 2)
import IniciarSesion from './pages/auth/IniciarSesion'
import Registro from './pages/auth/Registro'

// Lecciones (Equipo 4)
import Lecciones from './pages/lecciones/Lecciones'
import Cuento from './pages/lecciones/Cuento'
import Practica from './pages/lecciones/Practica'

// Videojuegos (Equipo 2)
import Videojuegos from './pages/videojuegos/Videojuegos'
import JugarNivel from './pages/videojuegos/JugarNivel'

// Casas de Resguardo (Equipo 3)
import Casas from './pages/casas/Casas'
import CasaDetalle from './pages/casas/CasaDetalle'

export default function App() {
  return (
    <Routes>
      {/* Layout envuelve a todas las páginas (Header + página + Footer) */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />

        {/* Sesión */}
        <Route path="/iniciar-sesion" element={<IniciarSesion />} />
        <Route path="/registro" element={<Registro />} />

        {/* Lecciones: abiertas, no piden cuenta */}
        <Route path="/lecciones" element={<Lecciones />} />
        <Route path="/lecciones/cuentos/:clave" element={<Cuento />} />
        <Route path="/lecciones/practica/:clave" element={<Practica />} />

        {/* Videojuegos: la lista es pública, jugar un nivel pide sesión */}
        <Route path="/videojuegos" element={<Videojuegos />} />
        <Route element={<RutaProtegida />}>
          <Route path="/videojuegos/:juego/nivel/:nivel" element={<JugarNivel />} />
        </Route>

        {/* Casas de Resguardo */}
        <Route path="/casas" element={<Casas />} />
        <Route path="/casas/:clave" element={<CasaDetalle />} />

        {/* Siempre al final: atrapa cualquier dirección que no exista */}
        <Route path="*" element={<EnConstruccion />} />
      </Route>
    </Routes>
  )
}
