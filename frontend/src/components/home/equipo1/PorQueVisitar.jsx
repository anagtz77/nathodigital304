// =========================================================
// PorQueVisitar.jsx — ★ EQUIPO 1 ★
// Sección: "¿Por qué visitar Las Moras?"
// Razones positivas para que los visitantes se interesen:
// naturaleza, gastronomía, tradiciones, artesanías, la
// lengua otomí viva, la gente de la comunidad, etc.
//
// INSTRUCCIONES PARA EL EQUIPO 1:
//   1. Sugerencia: guarden las razones en un arreglo y
//      recórranlo con .map() para dibujar tarjetas:
//        const RAZONES = [
//          { icono: '🌲', titulo: 'Naturaleza', texto: '...' },
//          ...
//        ]
//   2. Pueden copiar el estilo de las tarjetas de
//      ExploraPlataforma.jsx (misma carpeta home/).
//   3. Borren el <EspacioReservado ... /> cuando terminen.
// =========================================================
import EspacioReservado from '../../ui/EspacioReservado'
 
export default function PorQueVisitar() {
  return (
    <section id="por-que-visitar" className="mx-auto max-w-7xl px-4 py-16" aria-labelledby="titulo-visitar">
      {/* ▼▼▼ EQUIPO 1: SU CÓDIGO VA AQUÍ ▼▼▼ */}
 
      <EspacioReservado
        equipo="Equipo 1"
        titulo="¿Por qué visitar Las Moras?"
        archivo="src/components/home/equipo1/PorQueVisitar.jsx"
        pendientes={['Razones para visitar la comunidad', 'Tarjetas con ícono, título y texto breve', 'Opcional: botón de "Cómo llegar"']}
      />
      <h2 id="titulo-visitar" className="sr-only">¿Por qué visitar Las Moras?</h2>
 
      {/* ▲▲▲ EQUIPO 1: HASTA AQUÍ ▲▲▲ */}
    </section>
  )
}



