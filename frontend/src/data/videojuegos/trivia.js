// =========================================================
// trivia.js — Banco de preguntas de la Trivia (EQUIPO 2)
//
// ⚠️ Todas las preguntas y respuestas deben VERIFICARSE con
//    personas de la comunidad de Las Moras antes de publicarse.
//
// Formato de cada pregunta:
//   {
//     id: 1,
//     nivel: 1,                       ← 1 Fácil, 2 Medio, 3 Difícil
//     pregunta: '¿...?',
//     opciones: ['A', 'B', 'C', 'D'], ← en nivel 1 se muestran solo 3
//     correcta: 0,                    ← POSICIÓN de la respuesta correcta (empieza en 0)
//     dato: 'Dato cultural que aparece después de responder',
//     imagen: null,                   ← opcional: import de src/assets/img/juegos/
//   }
//
// Necesitan al menos: 5 preguntas de nivel 1, 8 de nivel 2 y 10 de nivel 3.
// =========================================================

export const PREGUNTAS_TRIVIA = [
  // NIVEL 1 (5 preguntas — 3 opciones cada una)
  {
    id: 1,
    nivel: 1,
    pregunta: '¿En qué país se encuentra principalmente el pueblo otomí?',
    opciones: ['México', 'Brasil', 'Argentina'],
    correcta: 0,
    dato: 'El pueblo otomí habita principalmente en el centro de México, en estados como Hidalgo, Estado de México, Querétaro, Guanajuato, Puebla y Veracruz.',
    imagen: null,
  },
  {
    id: 2,
    nivel: 1,
    pregunta: '¿Cómo se llama la lengua que habla el pueblo otomí?',
    opciones: ['Náhuatl', 'Hñähñu', 'Maya'],
    correcta: 1,
    dato: 'En su propia lengua, los otomíes del Valle del Mezquital se llaman a sí mismos "Hñähñu", que significa "los que hablan la lengua nasal".',
    imagen: null,
  },
  {
    id: 3,
    nivel: 1,
    pregunta: '¿Qué tipo de artesanía es representativa de la cultura otomí?',
    opciones: ['Vidrio soplado', 'Cerámica china', 'Bordados coloridos'],
    correcta: 2,
    dato: 'Los famosos "tenangos" son bordados originarios de Tenango de Doria, Hidalgo, reconocidos mundialmente por sus diseños llenos de vida.',
    imagen: null,
  },
  {
    id: 4,
    nivel: 1,
    pregunta: '¿Qué animal aparece frecuentemente en los bordados otomíes?',
    opciones: ['Pingüino', 'Venado', 'Jirafa'],
    correcta: 1,
    dato: 'El venado es uno de los animales más representados en los tenangos, junto con aves, conejos y armadillos, reflejando su conexión con la naturaleza.',
    imagen: null,
  },
  {
    id: 5,
    nivel: 1,
    pregunta: '¿Qué colores se utilizan frecuentemente en los bordados otomíes?',
    opciones: ['Colores vivos y variados', 'Solo blanco y negro', 'Solo gris'],
    correcta: 0,
    dato: 'Los bordados otomíes se caracterizan por combinar hilos de tonos muy brillantes como rosa mexicano, azul turquesa, verde, amarillo y rojo.',
    imagen: null,
  },

  // NIVEL 2 (8 preguntas — 4 opciones cada una)
  {
    id: 6,
    nivel: 2,
    pregunta: '¿Qué nombre utilizan algunas comunidades para referirse a su lengua y a su identidad cultural?',
    opciones: ['Purépecha', 'Hñähñu', 'Mazateco', 'Totonaco'],
    correcta: 1,
    dato: 'Dependiendo de la región, el pueblo otomí también se autodenomina "Hñähñu" (Valle del Mezquital), "Ñätho" (Valle de Toluca) o "Ñuhu" (Sierra Madre Oriental).',
    imagen: null,
  },
  {
    id: 7,
    nivel: 2,
    pregunta: '¿Qué cultura mesoamericana tuvo una importante relación histórica con pueblos otomíes en el centro de México?',
    opciones: ['Cultura olmeca', 'Cultura maya', 'Cultura mexica', 'Cultura zapoteca'],
    correcta: 2,
    dato: 'Los otomíes convivieron estrechamente con los mexicas en el Valle de México; incluso formaron parte clave de los ejércitos y señoríos del centro antes y durante la llegada de los españoles.',
    imagen: null,
  },
  {
    id: 8,
    nivel: 2,
    pregunta: '¿Qué característica distingue a las lenguas otomíes de otras lenguas indígenas?',
    opciones: [
      'Todas utilizan exactamente los mismos sonidos',
      'No tienen diferencias entre comunidades',
      'Se escriben únicamente con jeroglíficos',
      'Presentan diferentes variantes lingüísticas regionales',
    ],
    correcta: 3,
    dato: 'El otomí no es una lengua uniforme: cuenta con diversas variantes regionales que cambian en pronunciación y vocabulario según la geografía.',
    imagen: null,
  },
  {
    id: 9,
    nivel: 2,
    pregunta: '¿Qué importancia tiene el cerro del Xihuingo en el estudio de la historia regional del centro de México?',
    opciones: [
      'Es una zona arqueológica con vestigios prehispánicos',
      'Fue una capital del Imperio inca',
      'Es un sitio de origen maya en Yucatán',
      'Fue un puerto comercial del siglo XIX',
    ],
    correcta: 0,
    dato: 'Ubicado en Tepeapulco, Hidalgo, el cerro del Xihuingo alberga una pirámide de estilo teotihuacano y numerosos petroglifos que funcionaron como marcadores astronómicos.',
    imagen: null,
  },
  {
    id: 10,
    nivel: 2,
    pregunta: '¿Qué función cumplen los relatos tradicionales dentro de las comunidades otomíes?',
    opciones: [
      'Sustituir todas las ceremonias religiosas',
      'Transmitir conocimientos, valores y explicaciones del mundo',
      'Registrar únicamente acontecimientos políticos',
      'Servir exclusivamente como entretenimiento infantil',
    ],
    correcta: 1,
    dato: 'Las narraciones sobre cerros sagrados, manantiales y animales enseñan a las nuevas generaciones el respeto por el entorno y las normas de convivencia.',
    imagen: null,
  },
  {
    id: 11,
    nivel: 2,
    pregunta: '¿Qué actividad artesanal está relacionada con la elaboración de textiles otomíes?',
    opciones: [
      'Fundición de acero',
      'Fabricación de vidrio industrial',
      'Bordado y tejido',
      'Alfarería vidriada',
    ],
    correcta: 2,
    dato: 'Además de los bordados sobre manta, muchas artesanas otomíes dominan el telar de cintura para tejer fajas, quexquémitl y morrales con figuras geométricas.',
    imagen: null,
  },
  {
    id: 12,
    nivel: 2,
    pregunta: '¿Qué elemento puede tener un significado simbólico dentro de la cosmovisión otomí?',
    opciones: [
      'Exclusivamente los objetos tecnológicos',
      'La separación absoluta entre comunidad y naturaleza',
      'Únicamente las construcciones modernas',
      'La relación entre las personas, la tierra y la naturaleza',
    ],
    correcta: 3,
    dato: 'En la cosmovisión otomí, los cerros, el agua, el viento y la tierra son entidades vivas a las que se les pide permiso y se les agradece mediante ofrendas.',
    imagen: null,
  },
  {
    id: 13,
    nivel: 2,
    pregunta: '¿Por qué no se debe considerar que todas las comunidades otomíes tienen las mismas costumbres?',
    opciones: [
      'Porque cada comunidad puede tener variantes culturales, lingüísticas y regionales',
      'Porque pertenecen a países diferentes',
      'Porque no comparten ninguna raíz histórica',
      'Porque cada pueblo habla un idioma europeo distinto',
    ],
    correcta: 0,
    dato: 'Habitar zonas tan distintas como el semidesierto del Mezquital, las montañas de la Sierra o los valles altos moldeó fiestas, vestimentas y técnicas artesanales propias en cada región.',
    imagen: null,
  },

  // NIVEL 3 (10 preguntas — 4 opciones cada una)
  {
    id: 14,
    nivel: 3,
    pregunta: '¿Con qué otro nombre se conoce a la rama lingüística otomí dentro de la familia oto-mangue?',
    opciones: ['Huastecana', 'Otopame', 'Mixe-zoqueana', 'Yuto-nahua'],
    correcta: 1,
    dato: 'La rama otopame agrupa al otomí junto con lenguas hermanas como el mazahua, matlatzinca, tlahuica, pame y chichimeco jonaz.',
    imagen: null,
  },
  {
    id: 15,
    nivel: 3,
    pregunta: '¿Qué característica gramatical puede encontrarse en distintas variantes de la lengua otomí?',
    opciones: [
      'Ausencia total de verbos',
      'Uso exclusivo de palabras tomadas del español',
      'Uso de tonos para distinguir significados',
      'Carencia de vocales nasales',
    ],
    correcta: 2,
    dato: 'Al igual que otras lenguas oto-mangues, las variantes del otomí emplean tonos (alto, bajo y ascendente) que cambian por completo el significado de una palabra.',
    imagen: null,
  },
  {
    id: 16,
    nivel: 3,
    pregunta: '¿Qué documento histórico es una fuente importante para estudiar la vida de los pueblos indígenas del centro de México durante la época colonial?',
    opciones: [
      'Código de Hammurabi',
      'Libro de los Muertos egipcio',
      'Códice Dresde',
      'Códice Florentino',
    ],
    correcta: 3,
    dato: 'Aunque se enfoca principalmente en la cultura nahua, el Códice Florentino (compilado por Bernardino de Sahagún) registra valiosa información sobre los otomíes del centro de México.',
    imagen: null,
  },
  {
    id: 17,
    nivel: 3,
    pregunta: '¿Qué relación existe entre la lengua y la identidad de las comunidades otomíes?',
    opciones: [
      'La lengua transmite conocimientos, memoria e identidad colectiva',
      'La lengua es únicamente una herramienta comercial',
      'La lengua no tiene relación con las tradiciones',
      'La lengua solo se usa en documentos oficiales',
    ],
    correcta: 0,
    dato: 'A través de su lengua, las comunidades otomíes nombran su entorno, conservan su cosmovisión y fortalecen sus lazos comunitarios.',
    imagen: null,
  },
  {
    id: 18,
    nivel: 3,
    pregunta: '¿Qué proceso histórico contribuyó a la transformación de las comunidades otomíes durante el siglo XVI?',
    opciones: [
      'La conquista del Imperio romano',
      'La conquista española y la evangelización',
      'La colonización portuguesa de Brasil',
      'La Revolución Industrial europea',
    ],
    correcta: 1,
    dato: 'Durante el siglo XVI, los frailes elaboraron gramáticas y vocabularios en otomí para la evangelización, lo que dejó los primeros registros escritos de la lengua con alfabeto latino.',
    imagen: null,
  },
  {
    id: 19,
    nivel: 3,
    pregunta: '¿Qué importancia tiene el estudio de las variantes lingüísticas otomíes?',
    opciones: [
      'Busca eliminar las diferencias regionales',
      'Demuestra que todas las variantes son idiomas extranjeros',
      'Permite reconocer la diversidad y evolución de sus lenguas',
      'Sirve para unificar todas las lenguas en una sola',
    ],
    correcta: 2,
    dato: 'El Instituto Nacional de Lenguas Indígenas (INALI) reconoce nueve variantes lingüísticas del otomí en México, cada una con rasgos propios de su región.',
    imagen: null,
  },
  {
    id: 20,
    nivel: 3,
    pregunta: '¿Qué representa la tradición oral como patrimonio cultural?',
    opciones: [
      'Una actividad exclusiva de personas mayores sin valor educativo',
      'Una colección de documentos escritos únicamente en español',
      'Un conjunto de leyes escritas por autoridades coloniales',
      'Una forma de transmitir conocimientos, relatos y memoria histórica',
    ],
    correcta: 3,
    dato: 'Mediante cuentos, cantos y consejos de los abuelos, la tradición oral enseña valores, historia local y saberes sobre la naturaleza de generación en generación.',
    imagen: null,
  },
  {
    id: 21,
    nivel: 3,
    pregunta: '¿Qué pueblo indígena comparte con el otomí la pertenencia a la familia lingüística oto-mangue?',
    opciones: ['Zapoteco', 'Náhuatl', 'Maya', 'Purépecha'],
    correcta: 0,
    dato: 'La familia oto-mangue es una de las más antiguas y diversas de Mesoamérica; incluye al otomí, zapoteco, mixteco, mazateco y tlapaneco, entre otros.',
    imagen: null,
  },
  {
    id: 22,
    nivel: 3,
    pregunta: '¿Cuál es una consecuencia de la pérdida de una lengua indígena?',
    opciones: [
      'Se pierden únicamente algunas palabras',
      'Puede desaparecer parte del conocimiento y la memoria cultural de una comunidad',
      'No existe ninguna consecuencia cultural',
      'Se facilita la conservación de las tradiciones locales',
    ],
    correcta: 1,
    dato: 'Cada lengua encierra una forma única de entender el mundo; cuando deja de hablarse, se pierden saberes ecológicos, medicinales e históricos irreemplazables.',
    imagen: null,
  },
  {
    id: 23,
    nivel: 3,
    pregunta: '¿Qué significa preservar el patrimonio cultural inmaterial otomí?',
    opciones: [
      'Conservar únicamente objetos antiguos en museos',
      'Reemplazar las tradiciones por costumbres modernas',
      'Mantener vivas las lenguas, conocimientos, expresiones y prácticas culturales',
      'Prohibir cualquier intercambio cultural con otras regiones',
    ],
    correcta: 2,
    dato: 'El patrimonio inmaterial vive en las personas: se preserva cuando se habla la lengua en familia, se celebran fiestas tradicionales y se enseñan los oficios artesanales.',
    imagen: null,
  },
];