// =========================================================
// memorama.js — Cartas del Memorama (EQUIPO 2)
//
// Cada PAR = una carta con IMAGEN + una carta con la PALABRA en otomí.
// (Así el juego enseña vocabulario, no solo memoria.)
//
// Formato:
//   {
//     id: 1,
//     imagen: fotoMaiz,        ← import desde src/assets/img/juegos/
//     palabra: '...',          ← en otomí (verificada)
//     significado: 'Maíz',     ← en español
//   }
//
// Necesitan al menos 10 pares (el nivel Difícil usa 10).
// El juego elige al azar los que necesita cada nivel.
// =========================================================

export const PARES_MEMORAMA = [
  // BLOQUE 1 (1 al 10)
  {
    id: 1,
    imagen: null,
    palabra: 'Dängo',
    significado: 'Maíz',
  },
  {
    id: 2,
    imagen: null,
    palabra: 'Ndä',
    significado: 'Agua',
  },
  {
    id: 3,
    imagen: null,
    palabra: "M'onda",
    significado: 'Tierra',
  },
  {
    id: 4,
    imagen: null,
    palabra: 'Ngu',
    significado: 'Casa',
  },
  {
    id: 5,
    imagen: null,
    palabra: 'Mí',
    significado: 'Corazón',
  },
  {
    id: 6,
    imagen: null,
    palabra: 'Nänä',
    significado: 'Madre',
  },
  {
    id: 7,
    imagen: null,
    palabra: 'Tata',
    significado: 'Padre',
  },
  {
    id: 8,
    imagen: null,
    palabra: 'Dängu',
    significado: 'Grande',
  },
  {
    id: 9,
    imagen: null,
    palabra: "T'afi",
    significado: 'Blanco',
  },
  {
    id: 10,
    imagen: null,
    palabra: 'Hyadi',
    significado: 'Sol',
  },

  // BLOQUE 2 (11 al 20)
  {
    id: 11,
    imagen: null,
    palabra: 'Mähyoni',
    significado: 'Gracias',
  },
  {
    id: 12,
    imagen: null,
    palabra: 'Hñäki',
    significado: 'Lengua',
  },
  {
    id: 13,
    imagen: null,
    palabra: 'Ndähi',
    significado: 'Viento',
  },
  {
    id: 14,
    imagen: null,
    palabra: 'Zänä',
    significado: 'Luna',
  },
  {
    id: 15,
    imagen: null,
    palabra: 'Hñuni',
    significado: 'Comer',
  },
  {
    id: 16,
    imagen: null,
    palabra: 'Nthäti',
    significado: 'Mujer',
  },
  {
    id: 17,
    imagen: null,
    palabra: "B'efi",
    significado: 'Trabajo',
  },
  {
    id: 18,
    imagen: null,
    palabra: "M'ui",
    significado: 'Vivir',
  },
  {
    id: 19,
    imagen: null,
    palabra: 'Hmä',
    significado: 'Palabra',
  },
  {
    id: 20,
    imagen: null,
    palabra: 'Ngu̱',
    significado: 'Hogar',
  },

  // BLOQUE 3 (21 al 30 — sin repeticiones)
  {
    id: 21,
    imagen: null,
    palabra: 'Hñähñu',
    significado: 'Pueblo otomí',
  },
  {
    id: 22,
    imagen: null,
    palabra: 'Otopame',
    significado: 'Rama lingüística',
  },
  {
    id: 23,
    imagen: null,
    palabra: 'Hñämfo',
    significado: 'Lengua otomí (denominación regional)',
  },
  {
    id: 24,
    imagen: null,
    palabra: 'Döni',
    significado: 'Flor',
  },
  {
    id: 25,
    imagen: null,
    palabra: 'Zaa',
    significado: 'Árbol',
  },
  {
    id: 26,
    imagen: null,
    palabra: "T'oho",
    significado: 'Cerro / Montaña',
  },
  {
    id: 27,
    imagen: null,
    palabra: 'Tsibi',
    significado: 'Fuego',
  },
  {
    id: 28,
    imagen: null,
    palabra: 'Yë',
    significado: 'Lluvia',
  },
  {
    id: 29,
    imagen: null,
    palabra: "Ts'ints'ü",
    significado: 'Pájaro',
  },
  {
    id: 30,
    imagen: null,
    palabra: "Sät'ä",
    significado: 'Perro',
  },
];