// =========================================================
// BotonesDePrueba.jsx — ⚠️ SOLO PARA PROBAR, BORRAR AL FINAL
// Simulan que el jugador terminó el nivel, para probar que el
// guardado del progreso y el desbloqueo de niveles funcionan
// ANTES de que el juego real esté programado.
// =========================================================
 
export default function BotonesDePrueba({ onTerminar }) {
  return (
    <div className="mt-6 rounded-xl bg-carbon/5 p-4 text-center">
      <p className="text-sm font-bold text-carbon/60">Botones de prueba (se borran cuando el juego esté listo):</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => onTerminar({ puntaje: 1000, estrellas: 3, completado: true })} className="rounded-full bg-bosque px-4 py-2 font-bold text-manta">
          Ganar ★★★
        </button>
        <button type="button" onClick={() => onTerminar({ puntaje: 600, estrellas: 1, completado: true })} className="rounded-full bg-turquesa px-4 py-2 font-bold text-manta">
          Ganar ★
        </button>
        <button type="button" onClick={() => onTerminar({ puntaje: 200, estrellas: 0, completado: false })} className="rounded-full bg-grana px-4 py-2 font-bold text-manta">
          Perder
        </button>
      </div>
    </div>
  )
}
