// =========================================================
// juegos.js — Los 3 juegos y sus 3 niveles de dificultad
// (Módulo Videojuegos · EQUIPO 2)
//
// La "clave" (trivia, ahorcado, memorama) DEBE ser igual a la
// del backend: backend/apps/progreso/constantes.py
//
// "niveles" define qué cambia en cada dificultad. El juego
// recibe esta configuración como prop "config", así el mismo
// componente sirve para los 3 niveles.
// =========================================================
 
export const NOMBRES_NIVEL = {
  1: 'Fácil',
  2: 'Medio',
  3: 'Difícil',
}
 
export const JUEGOS = [
  {
    clave: 'trivia',
    nombre: 'Trivia',
    descripcion: 'Pon a prueba lo que sabes de la cultura y la historia de Las Moras.',
    color: 'bg-turquesa',
    niveles: {
      1: { preguntas: 5, segundosPorPregunta: null, opciones: 3 },  // sin tiempo, 3 opciones
      2: { preguntas: 8, segundosPorPregunta: 30, opciones: 4 },
      3: { preguntas: 10, segundosPorPregunta: 15, opciones: 4 },
    },
    // Cómo se ganan las estrellas (porcentaje de respuestas correctas)
    estrellas: '★ 60% · ★★ 80% · ★★★ 100% de aciertos. Menos de 60%: no se completa el nivel.',
  },
  {
    clave: 'ahorcado',
    nombre: 'Ahorcado',
    descripcion: 'Adivina la palabra en otomí letra por letra antes de quedarte sin intentos.',
    color: 'bg-grana',
    niveles: {
      1: { palabras: 3, intentos: 8, mostrarPista: true, mostrarImagen: true, segundos: null },
      2: { palabras: 4, intentos: 6, mostrarPista: true, mostrarImagen: false, segundos: null },
      3: { palabras: 5, intentos: 6, mostrarPista: false, mostrarImagen: false, segundos: 120 },
    },
    estrellas: '★ adivina al menos la mitad · ★★ todas · ★★★ todas sin gastar más de la mitad de los intentos.',
  },
  {
    clave: 'memorama',
    nombre: 'Memorama',
    descripcion: 'Encuentra las parejas: imagen y su nombre en otomí.',
    color: 'bg-bosque',
    niveles: {
      1: { pares: 6, columnas: 4, segundos: null },   // 12 cartas (3 × 4)
      2: { pares: 8, columnas: 4, segundos: null },   // 16 cartas (4 × 4)
      3: { pares: 10, columnas: 5, segundos: 120 },   // 20 cartas (4 × 5) y contra reloj
    },
    estrellas: 'Se completa al encontrar todas las parejas. ★★★ ≤ pares + 4 intentos · ★★ ≤ pares × 2 · ★ más intentos.',
  },
]
 
// Busca un juego por su clave:  buscarJuego('trivia')
export const buscarJuego = (clave) => JUEGOS.find((j) => j.clave === clave)
