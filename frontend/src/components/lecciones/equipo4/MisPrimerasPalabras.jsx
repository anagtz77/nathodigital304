import React, { useState, useRef } from 'react';
import './MisPrimerasPalabras.css';


const palabrasEjemplo = [
  {
    id: 1,
    otomi: '',
    espanol: 'Agua',
    imagen: '/img/lecciones/agua.jpeg',
    audio: '/audios/palabra-1.mp3',
  },
  {
    id: 2,
    otomi: '',
    espanol: 'Tierra',
    imagen: '/img/lecciones/tierra.jpeg',
    audio: '/audios/palabra-2.mp3',
  },
  {
    id: 3,
    otomi: '',
    espanol: 'Fuego',
    imagen: '/img/lecciones/fuego.jpeg',
    audio: '/audios/palabra-3.mp3',
  },
  {
    id: 4,
    otomi: '',
    espanol: 'Sol',
    imagen: '/img/lecciones/sol.jpeg',
    audio: '/audios/palabra-4.mp3',
  },
  {
    id: 5,
    otomi: '',
    espanol: 'Luna',
    imagen: '/img/lecciones/luna.jpeg',
    audio: '/audios/palabra-5.mp3',
  },
  {
    id: 6,
    otomi: '',
    espanol: 'Río',
    imagen: '/img/lecciones/rio.jpeg',
    audio: '/audios/palabra-6.mp3',
  },
  {
    id: 7,
    otomi: '',
    espanol: 'Árbol',
    imagen: '/img/lecciones/arbol.jpeg',
    audio: '/audios/palabra-7.mp3',
  },
  {
    id: 8,
    otomi: '',
    espanol: 'Flor',
    imagen: '/img/lecciones/flor.jpeg',
    audio: '/audios/palabra-8.mp3',
  },
  {
    id: 9,
    otomi: '',
    espanol: 'Casa',
    imagen: 'casa.jpeg',
    audio: '/audios/palabra-9.mp3',
  },
  {
    id: 10,
    otomi: '',
    espanol: 'Familia',
    imagen: '/img/lecciones/familia.jpeg',
    audio: '/audios/palabra-10.mp3',
  },
  {
    id: 11,
    otomi: '',
    espanol: 'Amigo',
    imagen: '/img/lecciones/amigos.jpeg',
    audio: '/audios/palabra-11.mp3',
  },
  {
    id: 12,
    otomi: '',
    espanol: 'Comida',
    imagen: '/img/lecciones/comida.jpeg',
    audio: '/audios/palabra-12.mp3',
  },
  {
    id: 13,
    otomi: '',
    espanol: 'Maíz',
    imagen: '/img/lecciones/maíz.jpeg',
    audio: '/audios/palabra-13.mp3',
  },
  {
    id: 14,
    otomi: '',
    espanol: 'Perro',
    imagen: '/img/lecciones/perro.jpeg',
    audio: '/audios/palabra-14.mp3',
  },
  {
    id: 15,
    otomi: '',
    espanol: 'Gato',
    imagen: '/img/lecciones/gato.jpeg',
    audio: '/audios/palabra-15.mp3',
  },
  {
    id: 16,
    otomi: '',
    espanol: 'Pájaro',
    imagen: '/img/lecciones/pajaro.jpeg',
    audio: '/audios/palabra-16.mp3',
  },
  {
    id: 17,
    otomi: '',
    espanol: 'Camino',
    imagen: '/img/lecciones/camino.jpeg',
    audio: '/audios/palabra-17.mp3',
  },
  {
    id: 18,
    otomi: '',
    espanol: 'Trabajo',
    imagen: '/img/lecciones/trabajo.jpeg',
    audio: '/audios/palabra-18.mp3',
  },
  {
    id: 19,
    otomi: '',
    espanol: 'Escuela',
    imagen: '/img/lecciones/escuela.jpeg',
    audio: '/audios/palabra-19.mp3',
  },
  {
    id: 20,
    otomi: '',
    espanol: 'Palabra',
    imagen: '/img/lecciones/palabra.jpeg',
    audio: '/audios/palabra-20.mp3',
  },
  // 👇 PARA AGREGAR UNA NUEVA PALABRA, PEGA UN BLOQUE NUEVO JUSTO AQUÍ ARRIBA DE ESTE CORCHETE "]"
];

export default function MisPrimerasPalabras({ palabras = palabrasEjemplo }) {
  const [indiceActual, setIndiceActual] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const audioRef = useRef(null);

  const palabra = palabras[indiceActual];

  const manejarVolteo = () => {
    setVolteada(!volteada);
  };

  const reproducirAudio = (e) => {
    e.stopPropagation();
    if (palabra?.audio) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      audioRef.current = new Audio(palabra.audio);
      audioRef.current.play().catch((err) => {
        console.warn('No se pudo reproducir el audio:', err);
      });
    }
  };

  const anteriorTarjeta = () => {
    setVolteada(false);
    setIndiceActual((prev) => (prev === 0 ? palabras.length - 1 : prev - 1));
  };

  const siguienteTarjeta = () => {
    setVolteada(false);
    setIndiceActual((prev) => (prev === palabras.length - 1 ? 0 : prev + 1));
  };

  if (!palabra) {
    return <p>No hay palabras disponibles.</p>;
  }

  return (
    <div className="leccion-contenedor">
      <div className="contador">
        Palabra {indiceActual + 1} de {palabras.length}
      </div>

      <div className="tarjeta-escena" onClick={manejarVolteo}>
        <div className={`tarjeta ${volteada ? 'esta-volteada' : ''}`}>
          
          <div className="tarjeta-cara tarjeta-frente">
            <img
              src={palabra.imagen}
              alt={palabra.otomi}
              className="tarjeta-imagen"
            />
            <h2 className="palabra-otomi">{palabra.otomi}</h2>
            <p className="instruccion-toque">Toca la tarjeta para ver su significado</p>

            <button
              type="button"
              className="btn-audio"
              onClick={reproducirAudio}
              aria-label="Escuchar pronunciación"
              title="Escuchar pronunciación"
            >
              🔊 Escuchar
            </button>
          </div>

          <div className="tarjeta-cara tarjeta-reverso">
            <span className="etiqueta-idioma">Español</span>
            <h2 className="palabra-espanol">{palabra.espanol}</h2>
            <p className="subtexto-otomi">({palabra.otomi})</p>
            
            <button
              type="button"
              className="btn-audio"
              onClick={reproducirAudio}
              aria-label="Escuchar pronunciación"
            >
              🔊 Escuchar de nuevo
            </button>
          </div>

        </div>
      </div>

      <div className="controles-navegacion">
        <button
          type="button"
          className="btn-flecha"
          onClick={anteriorTarjeta}
          aria-label="Tarjeta anterior"
        >
          ← Anterior
        </button>

        <button
          type="button"
          className="btn-flecha"
          onClick={siguienteTarjeta}
          aria-label="Siguiente tarjeta"
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
}