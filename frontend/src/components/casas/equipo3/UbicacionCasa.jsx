// =========================================================
// UbicacionCasa.jsx — ★ ESPACIO RESERVADO DEL EQUIPO 3
// Dónde está la casa y cómo llegar.
//
// PROPS:  casa → el objeto completo de data/casas.js
//         (usen casa.ubicacion: { referencia, mapaUrl })
//
// QUÉ DEBEN PROGRAMAR:
//   - Título "Ubicación" y la referencia para llegar
//     (ej. "A un costado de la capilla, camino al bosque")
//   - Botón "📍 Abrir en Google Maps" con casa.ubicacion.mapaUrl
//     (target="_blank" rel="noopener noreferrer")
//   - Si casa.ubicacion es null: "Ubicación por confirmar"
//
// ⚠ NO cambien el id="ubicacion": el botón 📍 de la tarjeta
//   baja directo a esta sección con ese id.
// Cuando terminen, BORREN el <EspacioReservado />.
// =========================================================
import EspacioReservado from '../../ui/EspacioReservado'

export default function UbicacionCasa({ casa }) {
  return (
    <section id="ubicacion" className="mt-10 scroll-mt-32" aria-label={`Ubicación de la casa de ${casa.nombre}`}>
      {/* ▼▼▼ EQUIPO 3: SU CÓDIGO VA AQUÍ ▼▼▼ */}

      <EspacioReservado
        equipo="Equipo 3"
        titulo={`Ubicación · ${casa.nombre}`}
        archivo="src/components/casas/equipo3/UbicacionCasa.jsx"
        pendientes={[
          'Referencia para llegar (casa.ubicacion.referencia)',
          'Botón "Abrir en Google Maps" (casa.ubicacion.mapaUrl)',
          'Si no hay ubicación: "Ubicación por confirmar"',
        ]}
      />

      {/* ▲▲▲ EQUIPO 3: HASTA AQUÍ ▲▲▲ */}
    </section>
  )
}
