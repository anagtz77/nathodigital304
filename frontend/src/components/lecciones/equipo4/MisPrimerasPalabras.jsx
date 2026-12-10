import React, { useState, useRef } from 'react';

export const PALABRAS = [
  { id: 1, espanol: 'Agua', imagen: '/img/lecciones/agua.jpeg', audio: '/img/audios/agua.mp3' },
  { id: 2, espanol: 'Tierra', imagen: '/img/lecciones/tierra.jpeg', audio: '/img/audios/tierra.mp3' },
  { id: 3, espanol: 'Fuego', imagen: '/img/lecciones/fuego.jpeg', audio: '/img/audios/fuego.mp3' },
  { id: 4, espanol: 'Sol', imagen: '/img/lecciones/sol.jpeg', audio: '/img/audios/sol.mp3' },
  { id: 5, espanol: 'Luna', imagen: '/img/lecciones/luna.jpeg', audio: '/img/audios/luna.mp3' },
  { id: 6, espanol: 'Río', imagen: '/img/lecciones/rio.jpeg', audio: '/img/audios/rio.mp3' },
  { id: 7, espanol: 'Árbol', imagen: '/img/lecciones/arbol.jpeg', audio: '/img/audios/arbol.mp3' },
  { id: 8, espanol: 'Flor', imagen: '/img/lecciones/flor.jpeg', audio: '/img/audios/flor.mp3' },
  { id: 9, espanol: 'Casa', imagen: '/img/lecciones/Casa.jpg', audio: '/img/audios/casa.mp3' },
  { id: 10, espanol: 'Familia', imagen: '/img/lecciones/familia.jpeg', audio: '/img/audios/familia.mp3' },
  { id: 11, espanol: 'Amigo', imagen: '/img/lecciones/amigos.jpeg', audio: '/img/audios/amigo.mp3' },
  { id: 12, espanol: 'Comida', imagen: '/img/lecciones/comida.jpeg', audio: '/img/audios/comida.mp3' },
  { id: 13, espanol: 'Maíz', imagen: '/img/lecciones/maiz.jpeg', audio: '/img/audios/maiz.mp3' },
  { id: 14, espanol: 'Perro', imagen: '/img/lecciones/perro.jpeg', audio: '/img/audios/perro.mp3' },
  { id: 15, espanol: 'Gato', imagen: '/img/lecciones/gato.jpeg', audio: '/img/audios/gato.mp3' },
  { id: 16, espanol: 'Pájaro', imagen: '/img/lecciones/pajaro.jpeg', audio: '/img/audios/pajaro.mp3' },
  { id: 17, espanol: 'Camino', imagen: '/img/lecciones/camino.jpeg', audio: '/img/audios/camino.mp3' },
  { id: 18, espanol: 'Trabajo', imagen: '/img/lecciones/trabajo.jpeg', audio: '/img/audios/trabajo.mp3' },
  { id: 19, espanol: 'Escuela', imagen: '/img/lecciones/escuela.jpeg', audio: '/img/audios/escuela.mp3' },
  { id: 20, espanol: 'Palabra', imagen: '/img/lecciones/palabra.jpeg', audio: '/img/audios/palabra.mp3' },
];

export default function MisPrimerasPalabras() {
  const [indiceActual, setIndiceActual] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const audioRef = useRef(null);

  const palabra = PALABRAS[indiceActual];

  const handleSiguiente = () => {
    setVolteada(false);
    setIndiceActual((prev) => (prev + 1) % PALABRAS.length);
  };

  const handleAnterior = () => {
    setVolteada(false);
    setIndiceActual((prev) => (prev - 1 + PALABRAS.length) % PALABRAS.length);
  };

  const reproducirAudio = (e) => {
    e.stopPropagation(); // Evita que la tarjeta se voltee al presionar el botón de sonido
    if (palabra.audio) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      audioRef.current = new Audio(palabra.audio);
      audioRef.current.play().catch((err) => console.error('Error al reproducir audio:', err));
    } else {
      alert(`Audio aún no disponible para "${palabra.espanol}"`);
    }
  };

  return (
    <div style={styles.contenedorPrincipal}>
      {/* Indicador de progreso */}
      <div style={styles.contador}>
        Palabra {indiceActual + 1} de {PALABRAS.length}
      </div>

      {/* Contenedor con perspectiva 3D para el giro de la tarjeta */}
      <div
        style={styles.escenaTarjeta}
        onClick={() => setVolteada(!volteada)}
        title="Haz clic para voltear la tarjeta"
      >
        <div
          style={{
            ...styles.tarjetaInner,
            transform: volteada ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* CARA FRONTAL: Imagen + Botón Audio */}
          <div style={styles.caraFrontal}>
            <div style={styles.contenedorImagen}>
              <img
                src={palabra.imagen}
                alt={palabra.espanol}
                style={styles.imagen}
              />
            </div>

            <button
              type="button"
              onClick={reproducirAudio}
              style={{
                ...styles.botonAudio,
                opacity: palabra.audio ? 1 : 0.65,
              }}
              aria-label="Escuchar palabra en otomí"
            >
              🔊 Escuchar en otomí
            </button>

            <span style={styles.pistaVolteo}>Toca la tarjeta para ver el significado ↻</span>
          </div>

          {/* CARA TRASERA: Significado en Español */}
          <div style={styles.caraTrasera}>
            <span style={styles.etiquetaIdioma}>ESPAÑOL</span>
            <h2 style={styles.textoEspanol}>{palabra.espanol}</h2>
            <span style={styles.pistaVolteoTrasera}>Toca para regresar ↺</span>
          </div>
        </div>
      </div>

      {/* Controles de navegación (← →) */}
      <div style={styles.controlesNavegacion}>
        <button
          type="button"
          onClick={handleAnterior}
          style={styles.botonFlecha}
          aria-label="Tarjeta anterior"
        >
          ← Anterior
        </button>

        <button
          type="button"
          onClick={handleSiguiente}
          style={styles.botonFlecha}
          aria-label="Siguiente tarjeta"
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
}

// Estilos integrados acordes a la paleta de Ñätho Digital
const styles = {
  contenedorPrincipal: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  contador: {
    backgroundColor: '#b52b65',
    color: '#ffffff',
    padding: '6px 16px',
    borderRadius: '999px',
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '0.5px',
    marginBottom: '20px',
  },
  escenaTarjeta: {
    width: '100%',
    maxWidth: '340px',
    height: '390px',
    perspective: '1000px',
    cursor: 'pointer',
    marginBottom: '24px',
  },
  tarjetaInner: {
    position: 'relative',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
    transformStyle: 'preserve-3d',
  },
  caraFrontal: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    backgroundColor: '#ffffff',
    border: '3px solid #e0b43b',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(20, 54, 38, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    boxSizing: 'border-box',
  },
  caraTrasera: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    transform: 'rotateY(180deg)',
    backgroundColor: '#143626',
    color: '#fdf6e7',
    border: '3px solid #e0b43b',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(20, 54, 38, 0.15)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    boxSizing: 'border-box',
  },
  contenedorImagen: {
    width: '100%',
    height: '220px',
    borderRadius: '14px',
    overflow: 'hidden',
    backgroundColor: '#f5efe2',
  },
  imagen: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  botonAudio: {
    backgroundColor: '#f5efe2',
    color: '#143626',
    border: '2px solid #143626',
    borderRadius: '999px',
    padding: '10px 20px',
    fontSize: '0.95rem',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  pistaVolteo: {
    fontSize: '0.78rem',
    color: '#6b7280',
  },
  etiquetaIdioma: {
    backgroundColor: '#e0b43b',
    color: '#143626',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: '800',
    letterSpacing: '1px',
    marginBottom: '12px',
  },
  textoEspanol: {
    fontSize: '2.2rem',
    fontWeight: '800',
    margin: '0 0 8px',
    color: '#ffffff',
  },
  pistaVolteoTrasera: {
    position: 'absolute',
    bottom: '20px',
    fontSize: '0.8rem',
    color: '#d1d5db',
  },
  controlesNavegacion: {
    display: 'flex',
    gap: '16px',
  },
  botonFlecha: {
    backgroundColor: '#143626',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    padding: '12px 24px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(20, 54, 38, 0.15)',
  },
};