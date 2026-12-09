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
//     imagen: null,            ← solo nivel 1 (aquí va como SVG incrustado, sin rutas)
//     audio: null,             ← opcional: '/audio/lecciones/palabra.mp3'
//   }
//
// Necesitan al menos: 3 palabras de nivel 1 (cortas), 4 de nivel 2 y 5 de nivel 3 (largas).
// =========================================================

// ---------------------------------------------------------
// Ilustraciones del nivel 1 (SVG incrustado: no requieren archivos ni imports)
// ---------------------------------------------------------
const svg = (cuerpo, fondo = '#FFF8E7') =>
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
      `<rect width="100" height="100" rx="12" fill="${fondo}"/>${cuerpo}</svg>`
  );

const IMG = {
  otomi: svg(
    `<g transform="translate(50 50)">` +
      `<g fill="#E63946"><path d="M0 -34 L8 -8 L-8 -8Z"/><path d="M0 34 L8 8 L-8 8Z"/><path d="M-34 0 L-8 8 L-8 -8Z"/><path d="M34 0 L8 8 L8 -8Z"/></g>` +
      `<g fill="#2E86AB"><path d="M-24 -24 L-4 -8 L-8 -4Z"/><path d="M24 -24 L4 -8 L8 -4Z"/><path d="M-24 24 L-4 8 L-8 4Z"/><path d="M24 24 L4 8 L8 4Z"/></g>` +
      `<circle r="6" fill="#FACC15"/></g>`,
    '#FFF3E0'
  ),
  maiz: svg(
    `<path d="M50 90 C20 70 18 40 36 26 C44 36 46 60 50 90Z" fill="#6AA84F"/>` +
      `<path d="M50 90 C80 70 82 40 64 26 C56 36 54 60 50 90Z" fill="#6AA84F"/>` +
      `<ellipse cx="50" cy="48" rx="15" ry="32" fill="#F4C430"/>` +
      `<g fill="#D9A400"><circle cx="44" cy="30" r="3"/><circle cx="56" cy="30" r="3"/><circle cx="44" cy="42" r="3"/><circle cx="56" cy="42" r="3"/><circle cx="44" cy="54" r="3"/><circle cx="56" cy="54" r="3"/><circle cx="50" cy="36" r="3"/><circle cx="50" cy="48" r="3"/><circle cx="50" cy="60" r="3"/></g>`,
    '#E8F4FD'
  ),
  milpa: svg(
    `<rect y="76" width="100" height="24" fill="#8B5A2B"/>` +
      `<g stroke="#4E9A2F" stroke-width="4"><path d="M22 78 V40"/><path d="M50 78 V30"/><path d="M78 78 V40"/></g>` +
      `<g fill="#6AA84F"><path d="M22 60 C8 58 6 46 10 40 C20 44 22 52 22 60Z"/><path d="M50 56 C64 54 66 42 62 36 C52 40 50 48 50 56Z"/><path d="M78 60 C92 58 94 46 90 40 C80 44 78 52 78 60Z"/></g>` +
      `<g fill="#F4C430"><ellipse cx="28" cy="46" rx="4" ry="9"/><ellipse cx="44" cy="40" rx="4" ry="9"/><ellipse cx="72" cy="46" rx="4" ry="9"/></g>`,
    '#DFF0FF'
  ),
  danza: svg(
    `<circle cx="50" cy="26" r="10" fill="#E0AC7E"/>` +
      `<path d="M50 36 L50 60" stroke="#C0392B" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M50 42 L26 24 M50 42 L74 28" stroke="#E0AC7E" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M38 56 H62 L72 90 H28Z" fill="#2E86AB"/>` +
      `<path d="M28 90 H72" stroke="#FACC15" stroke-width="4"/>` +
      `<path d="M40 14 L50 6 L60 14Z" fill="#FACC15"/>`,
    '#FFF3E0'
  ),
  barro: svg(
    `<path d="M36 22 H64 V30 C80 38 82 66 70 80 Q50 92 30 80 C18 66 20 38 36 30Z" fill="#B5532E"/>` +
      `<rect x="32" y="18" width="36" height="8" rx="3" fill="#8E3F20"/>` +
      `<path d="M26 52 H74" stroke="#F4C430" stroke-width="4"/>` +
      `<path d="M30 60 L38 66 L46 60 L54 66 L62 60 L70 66" stroke="#FFF" stroke-width="2.5" fill="none"/>`,
    '#FFF3E0'
  ),
};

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
    imagen: IMG.otomi,
    audio: null,
  },
  {
    id: 2,
    nivel: 1,
    palabra: 'MAIZ',
    significado: 'Maíz',
    pista: 'Alimento fundamental en muchas comunidades.',
    imagen: IMG.maiz,
    audio: null,
  },
  {
    id: 3,
    nivel: 1,
    palabra: 'MILPA',
    significado: 'Milpa',
    pista: 'Sistema tradicional de cultivo.',
    imagen: IMG.milpa,
    audio: null,
  },
  {
    id: 4,
    nivel: 1,
    palabra: 'DANZA',
    significado: 'Danza',
    pista: 'Expresión cultural mediante movimientos.',
    imagen: IMG.danza,
    audio: null,
  },
  {
    id: 5,
    nivel: 1,
    palabra: 'BARRO',
    significado: 'Barro',
    pista: 'Material utilizado para elaborar artesanías.',
    imagen: IMG.barro,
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
