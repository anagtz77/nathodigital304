// =========================================================
// ahorcado.js — Banco de palabras del Ahorcado (EQUIPO 2)
//
// Formato:
//   {
//     id: 1,
//     nivel: 1,
//     palabra: '...',          ← en MAYÚSCULAS y sin tildes/guiones para coincidir con el teclado
//     significado: '...',      ← palabra con ortografía correcta (se muestra al terminar)
//     pista: '...',            ← se muestra en niveles 1 y 2
//     imagen: null,            ← solo nivel 1 (import desde src/assets/img/juegos/)
//     audio: null,             ← opcional: '/audio/lecciones/palabra.mp3'
//   }
//
// Necesitan al menos: 3 palabras de nivel 1 (cortas), 4 de nivel 2 y 5 de nivel 3 (largas).
// =========================================================

// Letras del teclado del juego. Incluye las vocales y el saltillo (') del otomí.
export const TECLADO_AHORCADO = [
  'A B C D E F G H I J K L M',
  'N Ñ O P Q R S T U V W X Y Z',
  'Ä Ë Ö Ü A̱ E̱ O̱ \'',
].map((fila) => fila.split(' '));

export const PALABRAS_AHORCADO = [
  // NIVEL 1 (Palabras cortas — 4 a 5 letras)
  {
    id: 1,
    nivel: 1,
    palabra: 'OTOMI',
    significado: 'Otomí',
    pista: 'Pueblo indígena originario de México.',
    imagen: null,
    audio: null,
  },
  {
    id: 2,
    nivel: 1,
    palabra: 'MAIZ',
    significado: 'Maíz',
    pista: 'Alimento fundamental en muchas comunidades.',
    imagen: null,
    audio: null,
  },
  {
    id: 3,
    nivel: 1,
    palabra: 'MILPA',
    significado: 'Milpa',
    pista: 'Sistema tradicional de cultivo.',
    imagen: null,
    audio: null,
  },
  {
    id: 4,
    nivel: 1,
    palabra: 'DANZA',
    significado: 'Danza',
    pista: 'Expresión cultural mediante movimientos.',
    imagen: null,
    audio: null,
  },
  {
    id: 5,
    nivel: 1,
    palabra: 'BARRO',
    significado: 'Barro',
    pista: 'Material utilizado para elaborar artesanías.',
    imagen: null,
    audio: null,
  },

  // NIVEL 2 (Palabras medias — 6 a 9 letras)
  {
    id: 6,
    nivel: 2,
    palabra: 'HÑÄHÑU',
    significado: 'Hñähñu',
    pista: 'Nombre con el que algunas comunidades otomíes se identifican.',
    imagen: null,
    audio: null,
  },
  {
    id: 7,
    nivel: 2,
    palabra: 'TENANGO',
    significado: 'Tenango',
    pista: 'Bordado tradicional lleno de figuras coloridas.',
    imagen: null,
    audio: null,
  },
  {
    id: 8,
    nivel: 2,
    palabra: 'MEZQUITAL',
    significado: 'Mezquital',
    pista: 'Valle de Hidalgo con importante presencia otomí.',
    imagen: null,
    audio: null,
  },
  {
    id: 9,
    nivel: 2,
    palabra: 'ARTESANIA',
    significado: 'Artesanía',
    pista: 'Trabajo elaborado manualmente.',
    imagen: null,
    audio: null,
  },
  {
    id: 10,
    nivel: 2,
    palabra: 'TRADICION',
    significado: 'Tradición',
    pista: 'Costumbres transmitidas entre generaciones.',
    imagen: null,
    audio: null,
  },
  {
    id: 11,
    nivel: 2,
    palabra: 'BORDADO',
    significado: 'Bordado',
    pista: 'Técnica decorativa realizada con hilo y aguja.',
    imagen: null,
    audio: null,
  },
  {
    id: 12,
    nivel: 2,
    palabra: 'LENGUAJE',
    significado: 'Lenguaje',
    pista: 'Sistema de comunicación de un pueblo.',
    imagen: null,
    audio: null,
  },
  {
    id: 13,
    nivel: 2,
    palabra: 'OTOMIES',
    significado: 'Otomíes',
    pista: 'Nombre de los integrantes de este pueblo indígena.',
    imagen: null,
    audio: null,
  },
  {
    id: 14,
    nivel: 2,
    palabra: 'OTOPAME',
    significado: 'Otopame',
    pista: 'Rama lingüística relacionada con el otomí.',
    imagen: null,
    audio: null,
  },
  {
    id: 15,
    nivel: 2,
    palabra: 'ORALIDAD',
    significado: 'Oralidad',
    pista: 'Transmisión de conocimientos mediante la palabra hablada.',
    imagen: null,
    audio: null,
  },
  {
    id: 16,
    nivel: 2,
    palabra: 'IDENTIDAD',
    significado: 'Identidad',
    pista: 'Características que distinguen a un pueblo.',
    imagen: null,
    audio: null,
  },

  // NIVEL 3 (Palabras largas — 9 a 14 letras)
  {
    id: 17,
    nivel: 3,
    palabra: 'OTOMANGUE',
    significado: 'Oto-mangue',
    pista: 'Familia lingüística a la que pertenece el otomí.',
    imagen: null,
    audio: null,
  },
  {
    id: 18,
    nivel: 3,
    palabra: 'PATRIMONIO',
    significado: 'Patrimonio',
    pista: 'Conjunto de bienes y expresiones culturales heredadas.',
    imagen: null,
    audio: null,
  },
  {
    id: 19,
    nivel: 3,
    palabra: 'COSMOVISION',
    significado: 'Cosmovisión',
    pista: 'Forma de comprender el mundo, el universo y la naturaleza.',
    imagen: null,
    audio: null,
  },
  {
    id: 20,
    nivel: 3,
    palabra: 'MULTILINGÜISMO',
    significado: 'Multilingüismo',
    pista: 'Uso de varias lenguas en una comunidad.',
    imagen: null,
    audio: null,
  },
  {
    id: 21,
    nivel: 3,
    palabra: 'EVANGELIZACION',
    significado: 'Evangelización',
    pista: 'Proceso histórico ocurrido durante la época colonial.',
    imagen: null,
    audio: null,
  },
  {
    id: 22,
    nivel: 3,
    palabra: 'DIVERSIDAD',
    significado: 'Diversidad',
    pista: 'Variedad de lenguas, costumbres y expresiones culturales.',
    imagen: null,
    audio: null,
  },
];