export const CUENTOS = [
  {
    clave: 'cuento-1', // va en la dirección: /lecciones/cuentos/cuento-1
    titulo: 'El Tío Conejo y el maíz',
    resumen: 'Lee en español, cambia a otomí y escucha.',
    icono: '🌙',
    ilustracion: '/img/lecciones/cuento.jpeg',
    parrafosEs: [
      'En un año de mucha escasez, el astuto Tío Conejo logró guardar una buena cosecha de maíz. Pronto llegaron varios vecinos a pedirle un préstamo, aunque ninguno tenía intención de pagarle. Tío Conejo aceptó prestarles, pero los citó a la mañana siguiente con una hora de diferencia entre cada uno.',
      'A las 6:00 a. m. llegó Tío Cucaracha por su maíz, pero al oír acercarse a Tío Gallo, pidió que lo escondieran debajo de una olla.',
      'A las 7:00 a. m. llegó Tío Gallo y Tío Conejo le avisó del "desayuno" bajo la olla, así que el gallo se comió a la cucaracha. Luego, al oír los pasos de Tío Zorro, el gallo se escondió dentro de un saco.',
      'A las 8:00 a. m. llegó Tío Zorro y el conejo le señaló el saco, por lo que el zorro se comió al gallo. Segundos después, rugió Tío Tigre afuera, así que el zorro se ocultó detrás de unas pacas de paja.',
      'A las 9:00 a. m. llegó Tío Tigre y Tío Conejo le indicó dónde estaba el zorro, y el tigre acabó con él. Pero al escuchar los pasos de Tío Cazador, el tigre corrió a esconderse en el cuarto oscuro.',
      'A las 10:00 a. m. llegó Tío Cazador y el conejo le mostró la presa encerrada en el cuarto. El cazador disparó y cazó al tigre.',
      'Tan feliz quedó Tío Cazador con su trofeo, que le dijo a Tío Conejo que ya no necesitaba el préstamo. Así, el astuto conejo se libró de todos los aprovechados y conservó intacto todo su maíz.'
    ],
    parrafosOto: ['', '', '', '', '', '', ''], // misma cantidad de párrafos que en español
    audio: null, // ej. '/audio/cuentos/cuento-1.mp3'
  },
  {
    clave: 'poema-1',
    titulo: 'En busca de un amor',
    resumen: 'Lee en español, cambia a otomí y escucha.',
    icono: '🌽',
    ilustracion: '/img/lecciones/poema.jpeg',
    parrafosEs: [
      `No estás sola en las guerras que a veces toca librar,\nmi princesa, aquí tienes a tu caballero.`,
      `Si el rumbo se nubla, tu sonrisa es mi mapa y mi brújula\npara hallar el destino sin perder el corazón.`,
      `Eres el tesoro más grande que encontré en alta mar,\ny en cada paso que des, aquí sigo firme,\ncuidándote, creyendo en ti y empujando contigo.`
    ],
    parrafosOto: ['', '', ''],
    audio: null,
  },
  {
    clave: 'leyenda-1',
    titulo: 'El amor del sol y la luna',
    resumen: 'Una leyenda contada por la comunidad.',
    icono: '⛰️',
    ilustracion: '/img/lecciones/leyenda.jpeg',
    parrafosEs: [
      'Cuando el sol y la luna se encontraron por primera vez, se enamoraron perdidamente, y empezaron a vivir un gran amor. Dios eligió que cuando la Tierra se creara, el Sol iluminaría el día y la Luna la noche, así que tendrían que separarse. Ambos se entristecieron mucho, ya que sabían que nunca más volverían a verse y estarían obligados a vivir separados.',
      'Aunque intentaban ser fuertes separados y el Sol conseguía aguantar, la Luna no podía. Así que el Sol pidió que le dieran compañía a la Luna, ya que no aguantaría mucho tiempo sola, y aparecieron las estrellas. Y así viven, el Sol fingiendo ser feliz, y la Luna sin poder disimular su tristeza. El Sol arde de pasión por ella, y la Luna vive en las tinieblas de su pena.',
      'Muchos hombres han intentado conquistar a la Luna, pero nunca lo han conseguido, siempre han vuelto solos. Sucede que Dios decidió que ningún amor es totalmente imposible, ni siquiera el de la luna y el sol, así que un día, se creó el eclipse.',
      'Hoy, el Sol y la Luna viven esperando ese instante, ese instante donde pueden estar juntos y amarse sin que importe nada más.',
      'Cuando mires al Cielo y veas que el Sol cubre la Luna, es porque se reclina sobre ella y comienzan a amarse. Es, a ese acto de Amor, al que se le dio el nombre de Eclipse.'
    ],
    parrafosOto: ['', '', '', '', ''],
    audio: null,
  },
];

// Prácticas: cada una abre su componente del EQUIPO 4
export const PRACTICAS = [
  { 
    clave: 'primeras-palabras', 
    titulo: 'Mis primeras palabras', 
    descripcion: 'Tarjetas con imagen, palabra y sonido.', 
    icono: '🃏',
    imagen: '/img/lecciones/palabras.jpeg'
  },
  { 
    clave: 'escucha-y-elige', 
    titulo: 'Escucha y elige', 
    descripcion: 'Oye una palabra y toca la imagen correcta.', 
    icono: '🔊',
    imagen: null, // ← EQUIPO 4: falta la imagen de esta práctica
  },
];

export const PALABRAS = [
  { id: 1, otomi: '', espanol: 'Agua', imagen: '/img/lecciones/agua.jpeg', audio: null },
  { id: 2, otomi: '', espanol: 'Tierra', imagen: '/img/lecciones/tierra.jpeg', audio: null },
  { id: 3, otomi: '', espanol: 'Fuego', imagen: '/img/lecciones/fuego.jpeg', audio: null },
  { id: 4, otomi: '', espanol: 'Sol', imagen: '/img/lecciones/sol.jpeg', audio: null },
  { id: 5, otomi: '', espanol: 'Luna', imagen: '/img/lecciones/luna.jpeg', audio: null },
  { id: 6, otomi: '', espanol: 'Río', imagen: '/img/lecciones/rio.jpeg', audio: null },
  { id: 7, otomi: '', espanol: 'Árbol', imagen: '/img/lecciones/arbol.jpeg', audio: null },
  { id: 8, otomi: '', espanol: 'Flor', imagen: '/img/lecciones/flor.jpeg', audio: null },
  { id: 9, otomi: '', espanol: 'Casa', imagen: '/img/lecciones/casa.jpeg', audio: null },
  { id: 10, otomi: '', espanol: 'Familia', imagen: '/img/lecciones/familia.jpeg', audio: null },
  { id: 11, otomi: '', espanol: 'Amigo', imagen: '/img/lecciones/amigos.jpeg', audio: null },
  { id: 12, otomi: '', espanol: 'Comida', imagen: '/img/lecciones/comida.jpeg', audio: null },
  { id: 13, otomi: '', espanol: 'Maíz', imagen: '/img/lecciones/maiz.jpeg', audio: null },
  { id: 14, otomi: '', espanol: 'Perro', imagen: '/img/lecciones/perro.jpeg', audio: null },
  { id: 15, otomi: '', espanol: 'Gato', imagen: '/img/lecciones/gato.jpeg', audio: null },
  { id: 16, otomi: '', espanol: 'Pájaro', imagen: '/img/lecciones/pajaro.jpeg', audio: null },
  { id: 17, otomi: '', espanol: 'Camino', imagen: '/img/lecciones/camino.jpeg', audio: null },
  { id: 18, otomi: '', espanol: 'Trabajo', imagen: '/img/lecciones/trabajo.jpeg', audio: null },
  { id: 19, otomi: '', espanol: 'Escuela', imagen: '/img/lecciones/escuela.jpeg', audio: null },
  { id: 20, otomi: '', espanol: 'Palabra', imagen: '/img/lecciones/palabra.jpeg', audio: null },
];

export const buscarCuento = (clave) => CUENTOS.find((c) => c.clave === clave);