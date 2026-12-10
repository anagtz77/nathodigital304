// =========================================================
// memorama.js — Cartas del Memorama (EQUIPO 2)
//
// Cada PAR = una carta con IMAGEN + una carta con la PALABRA en otomí.
// (Así el juego enseña vocabulario, no solo memoria.)
//
// Formato:
//   {
//     id: 1,
//     imagen: IMG.maiz,        ← SVG incrustado (sin rutas ni archivos)
//     palabra: '...',          ← en otomí (verificada)
//     significado: 'Maíz',     ← en español
//   }
//
// Necesitan al menos 10 pares (el nivel Difícil usa 10).
// El juego elige al azar los que necesita cada nivel.
// Solo se incluyen pares con imagen: una carta sin imagen sale vacía.
// =========================================================

// ---------------------------------------------------------
// Ilustraciones (SVG incrustado: no requieren archivos ni imports)
// ---------------------------------------------------------
const svg = (cuerpo, fondo = '#FFF8E7') =>
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
      `<rect width="100" height="100" rx="12" fill="${fondo}"/>${cuerpo}</svg>`
  );

// Persona reutilizable (cabeza + cuerpo)
const persona = (cuerpo, cabello, extra = '') =>
  `<circle cx="50" cy="32" r="13" fill="#E0AC7E"/>` +
  `<path d="${cabello}" fill="#2B1B12"/>` +
  `<path d="${cuerpo}" fill="#C0392B"/>${extra}`;

const IMG = {
  maiz: svg(
    `<path d="M50 90 C20 70 18 40 36 26 C44 36 46 60 50 90Z" fill="#6AA84F"/>` +
      `<path d="M50 90 C80 70 82 40 64 26 C56 36 54 60 50 90Z" fill="#6AA84F"/>` +
      `<ellipse cx="50" cy="48" rx="15" ry="32" fill="#F4C430"/>` +
      `<g fill="#D9A400"><circle cx="44" cy="30" r="3"/><circle cx="56" cy="30" r="3"/><circle cx="44" cy="42" r="3"/><circle cx="56" cy="42" r="3"/><circle cx="44" cy="54" r="3"/><circle cx="56" cy="54" r="3"/><circle cx="50" cy="36" r="3"/><circle cx="50" cy="48" r="3"/><circle cx="50" cy="60" r="3"/></g>`,
    '#E8F4FD'
  ),
  agua: svg(
    `<path d="M50 14 C50 14 24 46 24 62 A26 26 0 0 0 76 62 C76 46 50 14 50 14Z" fill="#3498DB"/>` +
      `<path d="M38 62 A12 12 0 0 0 50 76" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '#EAF6FF'
  ),
  tierra: svg(
    `<rect x="0" y="58" width="100" height="42" fill="#8B5A2B"/>` +
      `<path d="M0 58 Q25 50 50 58 T100 58 V66 H0Z" fill="#6B4423"/>` +
      `<path d="M50 58 V36" stroke="#4E9A2F" stroke-width="4"/>` +
      `<path d="M50 44 C36 44 32 34 34 28 C44 28 50 34 50 44Z" fill="#6AA84F"/>` +
      `<path d="M50 40 C64 40 68 30 66 24 C56 24 50 30 50 40Z" fill="#6AA84F"/>`,
    '#DFF0FF'
  ),
  casa: svg(
    `<rect x="24" y="48" width="52" height="38" fill="#E8C39E"/>` +
      `<path d="M16 50 L50 20 L84 50Z" fill="#B5532E"/>` +
      `<rect x="43" y="62" width="14" height="24" fill="#6B3E1E"/>` +
      `<rect x="29" y="56" width="10" height="10" fill="#87CEEB"/>` +
      `<rect x="61" y="56" width="10" height="10" fill="#87CEEB"/>`,
    '#EAF6FF'
  ),
  corazon: svg(
    `<path d="M50 82 C10 55 15 22 38 24 C46 25 50 32 50 36 C50 32 54 25 62 24 C85 22 90 55 50 82Z" fill="#E63946"/>`,
    '#FFF0F0'
  ),
  madre: svg(
    persona(
      'M32 90 C32 62 40 52 50 52 C60 52 68 62 68 90Z',
      'M36 30 C36 14 64 14 64 30 C64 24 56 20 50 20 C44 20 36 24 36 30Z M36 30 V50 H42 V30Z M64 30 V50 H58 V30Z',
      `<path d="M34 62 L66 62 L70 90 L30 90Z" fill="#2E86AB"/>`
    ),
    '#FFF3E0'
  ),
  padre: svg(
    persona(
      'M30 90 C30 62 38 52 50 52 C62 52 70 62 70 90Z',
      'M38 26 C40 18 60 18 62 26Z',
      `<ellipse cx="50" cy="24" rx="24" ry="5" fill="#C9A66B"/><path d="M38 24 C38 10 62 10 62 24Z" fill="#C9A66B"/>`
    ).replace('#C0392B', '#2E86AB'),
    '#FFF3E0'
  ),
  grande: svg(
    `<circle cx="38" cy="52" r="30" fill="#8E6BBF"/>` +
      `<circle cx="82" cy="78" r="8" fill="#B9A3DB"/>` +
      `<path d="M14 90 H62 M14 90 L20 86 M14 90 L20 94 M62 90 L56 86 M62 90 L56 94" stroke="#444" stroke-width="2.5" fill="none"/>`,
    '#F4EEFB'
  ),
  blanco: svg(
    `<circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="#BBB" stroke-width="3"/>` +
      `<path d="M34 40 Q42 30 54 32" stroke="#E5E5E5" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    '#DADDE2'
  ),
  sol: svg(
    `<g stroke="#F59E0B" stroke-width="5" stroke-linecap="round">` +
      `<path d="M50 10 V22 M50 78 V90 M10 50 H22 M78 50 H90 M22 22 L30 30 M70 70 L78 78 M78 22 L70 30 M30 70 L22 78"/></g>` +
      `<circle cx="50" cy="50" r="19" fill="#FBBF24"/>`,
    '#FFF9DB'
  ),
  lengua: svg(
    `<path d="M14 40 Q50 24 86 40 Q80 80 50 82 Q20 80 14 40Z" fill="#C0392B"/>` +
      `<path d="M14 40 Q50 24 86 40 Q50 48 14 40Z" fill="#fff"/>` +
      `<path d="M36 52 Q50 46 64 52 V70 A14 14 0 0 1 36 70Z" fill="#FF8FA3"/>` +
      `<path d="M50 52 V68" stroke="#E0607A" stroke-width="2"/>`,
    '#FFF0F0'
  ),
  viento: svg(
    `<g stroke="#5B8DB8" stroke-width="5" fill="none" stroke-linecap="round">` +
      `<path d="M12 36 H58 A10 10 0 1 0 48 26"/>` +
      `<path d="M12 52 H78 A11 11 0 1 1 67 63"/>` +
      `<path d="M12 68 H46 A9 9 0 1 1 37 77"/></g>`,
    '#EAF4FA'
  ),
  luna: svg(
    `<path d="M62 14 A38 38 0 1 0 86 64 A30 30 0 1 1 62 14Z" fill="#F5E6A8"/>` +
      `<circle cx="22" cy="26" r="2.5" fill="#fff"/><circle cx="82" cy="30" r="2" fill="#fff"/><circle cx="76" cy="86" r="2" fill="#fff"/>`,
    '#1F2A44'
  ),
  mujer: svg(
    persona(
      'M38 54 H62 L74 90 H26Z',
      'M36 30 C36 14 64 14 64 30 C64 24 56 20 50 20 C44 20 36 24 36 30Z M36 30 V44 H41 V30Z M64 30 V44 H59 V30Z',
      ''
    ).replace('#C0392B', '#D63384'),
    '#FFF0F6'
  ),
  flor: svg(
    `<path d="M50 56 V92" stroke="#4E9A2F" stroke-width="5"/>` +
      `<path d="M50 78 C36 78 32 68 34 62 C44 62 50 68 50 78Z" fill="#6AA84F"/>` +
      `<g fill="#EC4899"><circle cx="50" cy="26" r="13"/><circle cx="72" cy="42" r="13"/><circle cx="64" cy="66" r="0"/><circle cx="28" cy="42" r="13"/><circle cx="36" cy="60" r="13"/><circle cx="64" cy="60" r="13"/></g>` +
      `<circle cx="50" cy="46" r="11" fill="#FACC15"/>`,
    '#F0FFF0'
  ),
  arbol: svg(
    `<rect x="44" y="52" width="12" height="38" fill="#7B4A24"/>` +
      `<circle cx="50" cy="36" r="24" fill="#2E8B57"/>` +
      `<circle cx="34" cy="46" r="15" fill="#3FA66B"/><circle cx="66" cy="46" r="15" fill="#3FA66B"/>`,
    '#E6F6FF'
  ),
  cerro: svg(
    `<path d="M0 86 L36 30 L72 86Z" fill="#7A6A58"/>` +
      `<path d="M44 86 L72 42 L100 86Z" fill="#9A8A76"/>` +
      `<path d="M28 42 L36 30 L44 42 L38 40 L34 44Z" fill="#fff"/>` +
      `<rect y="86" width="100" height="14" fill="#4E9A2F"/>`,
    '#DFF0FF'
  ),
  fuego: svg(
    `<path d="M50 12 C58 32 78 42 74 64 A24 24 0 0 1 26 64 C26 50 36 44 40 34 C44 40 46 44 48 44 C50 34 48 22 50 12Z" fill="#F97316"/>` +
      `<path d="M50 48 C56 58 64 62 62 72 A12 12 0 0 1 38 72 C38 64 46 60 50 48Z" fill="#FACC15"/>`,
    '#FFF4E5'
  ),
  lluvia: svg(
    `<g fill="#9AA5B1"><circle cx="34" cy="34" r="16"/><circle cx="54" cy="28" r="20"/><circle cx="72" cy="38" r="14"/><rect x="22" y="36" width="62" height="14"/></g>` +
      `<g stroke="#3498DB" stroke-width="4" stroke-linecap="round"><path d="M32 62 L28 74 M48 62 L44 74 M64 62 L60 74 M80 62 L76 74 M40 78 L36 90 M56 78 L52 90 M72 78 L68 90"/></g>`,
    '#EAF1F7'
  ),
  pajaro: svg(
    `<ellipse cx="46" cy="56" rx="26" ry="20" fill="#3B82F6"/>` +
      `<circle cx="70" cy="40" r="12" fill="#3B82F6"/>` +
      `<path d="M81 38 L94 42 L81 46Z" fill="#F59E0B"/>` +
      `<circle cx="73" cy="38" r="2.5" fill="#fff"/><circle cx="73.5" cy="38" r="1.2" fill="#000"/>` +
      `<path d="M22 54 L6 46 L12 62Z" fill="#2563EB"/>` +
      `<path d="M40 54 Q50 40 60 58 Q50 66 40 54Z" fill="#1D4ED8"/>` +
      `<path d="M42 74 V86 M52 74 V86" stroke="#F59E0B" stroke-width="3"/>`,
    '#E8F6FF'
  ),
  perro: svg(
    `<path d="M24 34 C14 34 12 56 22 62 C26 52 28 42 24 34Z" fill="#6B4423"/>` +
      `<path d="M76 34 C86 34 88 56 78 62 C74 52 72 42 76 34Z" fill="#6B4423"/>` +
      `<ellipse cx="50" cy="52" rx="28" ry="28" fill="#C68642"/>` +
      `<ellipse cx="50" cy="66" rx="14" ry="11" fill="#F5DEB3"/>` +
      `<ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#222"/>` +
      `<circle cx="39" cy="46" r="3.5" fill="#222"/><circle cx="61" cy="46" r="3.5" fill="#222"/>` +
      `<path d="M50 64 V70" stroke="#222" stroke-width="2"/>`,
    '#FFF3E0'
  ),
};

export const PARES_MEMORAMA = [
  {
    id: 1,
    imagen: IMG.maiz,
    palabra: 'Dängo',
    significado: 'Maíz',
  },
  {
    id: 2,
    imagen: IMG.agua,
    palabra: 'Ndä',
    significado: 'Agua',
  },
  {
    id: 3,
    imagen: IMG.tierra,
    palabra: "M'onda",
    significado: 'Tierra',
  },
  {
    id: 4,
    imagen: IMG.casa,
    palabra: 'Ngu',
    significado: 'Casa',
  },
  {
    id: 5,
    imagen: IMG.corazon,
    palabra: 'Mí',
    significado: 'Corazón',
  },
  {
    id: 6,
    imagen: IMG.madre,
    palabra: 'Nänä',
    significado: 'Madre',
  },
  {
    id: 7,
    imagen: IMG.padre,
    palabra: 'Tata',
    significado: 'Padre',
  },
  {
    id: 8,
    imagen: IMG.grande,
    palabra: 'Dängu',
    significado: 'Grande',
  },
  {
    id: 9,
    imagen: IMG.blanco,
    palabra: "T'afi",
    significado: 'Blanco',
  },
  {
    id: 10,
    imagen: IMG.sol,
    palabra: 'Hyadi',
    significado: 'Sol',
  },
  {
    id: 12,
    imagen: IMG.lengua,
    palabra: 'Hñäki',
    significado: 'Lengua',
  },
  {
    id: 13,
    imagen: IMG.viento,
    palabra: 'Ndähi',
    significado: 'Viento',
  },
  {
    id: 14,
    imagen: IMG.luna,
    palabra: 'Zänä',
    significado: 'Luna',
  },
  {
    id: 16,
    imagen: IMG.mujer,
    palabra: 'Nthäti',
    significado: 'Mujer',
  },
  {
    id: 24,
    imagen: IMG.flor,
    palabra: 'Döni',
    significado: 'Flor',
  },
  {
    id: 25,
    imagen: IMG.arbol,
    palabra: 'Zaa',
    significado: 'Árbol',
  },
  {
    id: 26,
    imagen: IMG.cerro,
    palabra: "T'oho",
    significado: 'Cerro / Montaña',
  },
  {
    id: 27,
    imagen: IMG.fuego,
    palabra: 'Tsibi',
    significado: 'Fuego',
  },
  {
    id: 28,
    imagen: IMG.lluvia,
    palabra: 'Yë',
    significado: 'Lluvia',
  },
  {
    id: 29,
    imagen: IMG.pajaro,
    palabra: "Ts'ints'ü",
    significado: 'Pájaro',
  },
  {
    id: 30,
    imagen: IMG.perro,
    palabra: "Sät'ä",
    significado: 'Perro',
  },
];
