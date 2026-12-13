export const CASAS = [
  {
    clave: 'vestigios',            // va en la dirección: /casas/vestigios
    nombre: 'Vestigios Arqueológicos',
    icono: '🏺',
    resumen: 'Objetos y lugares que guardan la memoria de la comunidad.',
    foto: '/img/casas/vestigios/principal.jpg',
    fotoAlt: 'Casa de resguardo de vestigios arqueológicos',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'La Casa de resguardo de Vestigios Arqueológicos guarda objetos que han aparecido en los terrenos y caminos de Las Moras. Son huellas de las personas que habitaron este lugar mucho antes que nosotros y nos ayudan a entender cómo vivían, qué comían y cómo trabajaban.',
      'Aquí se conservan fragmentos de cerámica, vasijas, herramientas de piedra y otras piezas que la comunidad ha ido reuniendo y cuidando. Cada objeto cuenta una parte de la historia del pueblo otomí y es una razón para seguir protegiendo nuestro territorio.',
    ],
    // ✎ Texto que aparece debajo del título "Galería" (opcional; bórralo si no lo quieres)
    galeriaTexto: [
      'Estas son algunas de las piezas que se resguardan en la casa. Si encuentras un objeto antiguo, no lo muevas ni te lo lleves: avisa a la comunidad para que se pueda cuidar. Toca cualquier imagen para verla en grande.',
    ],
    // ✎ pie = título corto de la foto · texto = descripción más larga (opcional)
    galeria: [
      { src: '/img/casas/vestigios/Vestigio1.JPG', alt: 'Fragmentos de cerámica en una cazuela junto a herramientas de piedra',
        pie: 'Tepalcates y herramientas de piedra',
        texto: 'Fragmentos de cerámica antigua (tepalcates), algunos todavía con pintura, junto a piedras trabajadas a mano que se usaban para moler.' },
      { src: '/img/casas/vestigios/Vestigio2.JPG', alt: 'Estante de madera con piedras trabajadas y un mapa de la zona',
        pie: 'Piedras trabajadas',
        texto: 'Piedras que fueron talladas y usadas como herramientas. Están acomodadas junto a un mapa que muestra dónde se encontraron.' },
      { src: '/img/casas/vestigios/Vestigio3.JPG', alt: 'Vitrina con vasijas y cuencos de barro antiguos',
        pie: 'Vasijas de barro',
        texto: 'Cuencos y vasijas de barro que se usaban para guardar y servir alimentos. En la repisa de abajo hay piezas pequeñas de barro y piedra.' },
    ],
    ubicacion: {
  referencia: 'Casa de resguardo de Vestigios Arqueológicos. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/yWw4kc5jBKtXZMpx9',
  embedUrl: 'https://www.google.com/maps?q=19.803863,-99.412387&output=embed',
},            // ★ EQUIPO 3: { referencia, mapaUrl }
  },
  {
    clave: 'comida',
    nombre: 'Comida Tradicional',
    icono: '🍲',
    resumen: 'Platillos, ingredientes y recetas que se heredan.',
    foto: '/img/casas/comida/principal.jpg',
    fotoAlt: 'Casa de resguardo de comida tradicional',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'En la Casa de resguardo de Comida Tradicional se cuida la cocina que ha pasado de generación en generación en Las Moras. Aquí la comida no es solo alimento: es una forma de convivir, de agradecer a la tierra y de mantener viva la memoria de la comunidad.',
      'Muchos de los ingredientes se siembran o se recolectan en el monte y la milpa: maíz, nopales, quelites, calabaza, jitomate y hierbas de olor. Se preparan con técnicas de siempre, como el nixtamal, el comal y la cazuela de barro.',
    ],
    // ✎ Texto que aparece debajo del título "Galería" (opcional; bórralo si no lo quieres)
    galeriaTexto: [
      'Estas fotografías se tomaron durante una comida compartida con la comunidad. Toca cualquier imagen para verla en grande.',
    ],
    // ✎ pie = título corto de la foto · texto = descripción más larga (opcional)
    galeria: [
      { src: '/img/casas/comida/comida1.jpg', alt: 'Tortillas hechas a mano, nopales y pepino sobre un mantel azul',
        pie: 'Tortillas, nopales y pepino',
        texto: 'Las tortillas se hacen a mano y se cuecen en el comal. Se acompañan de nopales y verduras frescas.' },
      { src: '/img/casas/comida/comida2.jpg', alt: 'Jarra con agua fresca de color rosa',
        pie: 'Agua fresca',
        texto: 'Agua fresca preparada con frutas de temporada para acompañar la comida.' },
      { src: '/img/casas/comida/comida3.jpg', alt: 'Cazuela de barro con nopales, jitomate y chile',
        pie: 'Nopales guisados',
        texto: 'Nopales con jitomate, cebolla y chile, servidos en cazuela de barro.' },
      { src: '/img/casas/comida/comida4.jpg', alt: 'Cazuela de barro con jitomate, cebolla y cilantro',
        pie: 'Salsa fresca',
        texto: 'Jitomate, cebolla y cilantro picados: una salsa fresca que no falta en la mesa.' },
      { src: '/img/casas/comida/comida5.jpg', alt: 'Cebolla y cilantro picados en un recipiente',
        pie: 'Cebolla y cilantro',
        texto: 'Ingredientes picados y listos para acompañar los platillos.' },
      { src: '/img/casas/comida/comida6.jpg', alt: 'Cazuela de barro con calabacitas y quelites en caldo',
        pie: 'Caldo de calabacitas y quelites',
        texto: 'Calabacitas y quelites cocidos en caldo, un platillo sencillo hecho con lo que da la milpa.' },
    ],
    ubicacion: {
  referencia: 'Casa de resguardo de Comida Tradicional. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/esAtWCDcovL7VwaTA',
  embedUrl: 'https://www.google.com/maps?q=19.792265,-99.418049&output=embed',
},
  },
  {
    clave: 'lengua',
    nombre: 'Cuentos y Leyendas',
    icono: '🗣️',
    resumen: 'Cuentos, leyendas y palabras en ñätho.',
    foto: '/img/casas/lengua/principal.jpg',
    fotoAlt: 'Letrero de la Casa de resguardo de Cuentos y Leyendas, comunidad otomí Las Moras',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'La Casa de resguardo de Cuentos y Leyendas cuida la memoria que se cuenta de voz en voz en Las Moras. Durante generaciones, las abuelas y los abuelos han transmitido historias sobre el origen de las cosas, los animales del monte, el sol, la luna y los seres que habitan el bosque.',
      'Estas historias se han contado en ñätho, la lengua otomí de la comunidad. Cada vez que se cuentan, también se aprenden palabras, se recuerdan costumbres y se enseña a respetar la naturaleza y a los mayores.',
      'Aquí se reúnen y se escuchan los relatos para que no se pierdan. Algunos de ellos los puedes leer y escuchar, en español y en otomí, en la sección de Lecciones de esta plataforma.',
    ],
    galeria: [],
    ubicacion: {
  referencia: 'Casa de resguardo de Cuentos y Leyendas. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/4QNwzaYg5J1e1zBi6',
  embedUrl: 'https://www.google.com/maps?q=19.802075,-99.412304&output=embed',
},
  },
  {
    clave: 'herbolaria',
    nombre: 'Medicina Tradicional',
    icono: '🌿',
    resumen: 'Plantas medicinales y el saber de cómo usarlas.',
    foto: '/img/casas/herbolaria/principal.jpeg',
    fotoAlt: 'Letrero de la Casa de resguardo de Medicina Tradicional, comunidad otomí Las Moras',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'La Casa de resguardo de Medicina Tradicional cuida el conocimiento sobre las plantas que crecen en Las Moras y la manera en que se han usado para aliviar malestares. Es un saber que las familias han guardado por generaciones y que se aprende observando, cultivando y escuchando a las personas mayores.',
      'En su huerto se siembran y se cuidan plantas aromáticas y medicinales que se preparan en tés, baños, pomadas o compresas. Saber cuándo cortarlas, qué parte usar y cómo prepararlas también forma parte de la herencia otomí de la comunidad.',
      'La información de esta casa es para conocer y valorar la medicina tradicional; no sustituye la consulta con un médico.',
    ],
    // ✎ Texto que aparece debajo del título "Galería" (opcional; bórralo si no lo quieres)
    galeriaTexto: [
      'Algunas de las plantas que se cultivan en el huerto de la casa. Toca cualquier imagen para verla en grande.',
    ],
    // ✎ pie = título corto de la foto · texto = descripción más larga (opcional)
    galeria: [
      { src: '/img/casas/herbolaria/herbolaria1.jpg', alt: 'Arbusto de romero con flores pequeñas',
        pie: 'Romero',
        texto: 'Planta aromática de hojas delgadas. Tradicionalmente se usa en té para la digestión y en baños o friegas para los dolores del cuerpo.' },
      { src: '/img/casas/herbolaria/herbolaria2.jpg', alt: 'Flores blancas con centro amarillo',
        pie: 'Manzanilla',
        texto: 'De flores blancas con centro amarillo. Su té se usa tradicionalmente para el dolor de estómago y para ayudar a descansar.' },
      { src: '/img/casas/herbolaria/herbolaria3.jpg', alt: 'Persona mostrando plantas medicinales sembradas en macetas',
        pie: 'Huerto de plantas medicinales',
        texto: 'Muchas plantas se siembran en macetas y costales para tenerlas cerca de la casa y cortarlas cuando se necesitan.' },
      { src: '/img/casas/herbolaria/herbolaria4.jpg', alt: 'Fruto verde en una rama con hojas alargadas',
        pie: 'Tejocote',
        texto: 'Además de comerse, su fruto y sus hojas se usan tradicionalmente en tés y jarabes para la tos en temporada de frío.' },
    ],
    ubicacion:{
  referencia: 'Casa de resguardo de Medicina Tradicional. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/9JqP5BQnJfcd6UK77',
  embedUrl: 'https://www.google.com/maps?q=19.794986,-99.417078&output=embed',
},
  },
  {
    clave: 'textiles',
    nombre: 'Textiles y Costura Tradicional',
    icono: '🧵',
    resumen: 'Bordados, tejidos y prendas hechas a mano en la comunidad.',
    foto: '/img/casas/textiles/principal.JPG',
    fotoAlt: 'Mesa con un mantel bordado y prendas tejidas a mano',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'La Casa de resguardo de Textiles y Costura Tradicional guarda el trabajo de las manos que bordan, tejen y cosen en Las Moras. En cada pieza se combinan técnicas que se enseñan de madres a hijas, como el punto de cruz, el tejido con gancho y el hilado de lana.',
      'Los bordados muestran flores, hojas, estrellas y animales, figuras que forman parte de la tradición otomí. Con ellos se hacen manteles, servilletas, blusas, bolsas y prendas para las fiestas y las danzas de la comunidad.',
    ],
    // ✎ Texto que aparece debajo del título "Galería" (opcional; bórralo si no lo quieres)
    galeriaTexto: [
      'Algunas de las prendas y piezas que se resguardan en la casa. Toca cualquier imagen para verla en grande.',
    ],
    // ✎ pie = título corto de la foto · texto = descripción más larga (opcional)
    galeria: [
      { src: '/img/casas/textiles/textiles1.jpeg', alt: 'Chaqueta café con figuras blancas de flores y grecas, colgada frente al bosque',
        pie: 'Chaqueta tradicional',
        texto: 'Chaqueta de terciopelo con figuras de flores, hojas y grecas aplicadas a mano, acompañada de una pañoleta roja.' },
      { src: '/img/casas/textiles/textiles2.jpeg', alt: 'Blusa tradicional naranja con flequillo de carrizo y flores de lentejuela',
        pie: 'Blusa tradicional con flequillo',
        texto: 'Blusa naranja adornada con un flequillo hecho de carrizo, galón dorado y flores de lentejuela.' },
      { src: '/img/casas/textiles/textiles3.jpeg', alt: 'Mesa con mantel bordado en punto de cruz, servilletas, bolsas de lana y un huso con estambre',
        pie: 'Bordado y tejido',
        texto: 'Mantel bordado en punto de cruz, servilletas con orillas tejidas a gancho, bolsas de lana y el huso con el que se hila el estambre.' },
    ],
    ubicacion: {
  referencia: 'Casa de resguardo de Textiles y Costura Tradicional. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/1xid1GwP3sX8GW3h6',
  embedUrl: 'https://www.google.com/maps?q=19.760214,-99.431050&output=embed',
},
  },
  {
    clave: 'artes',
    nombre: 'Artes y Artesanías',
    icono: '🎨',
    resumen: 'Pintura, música, danza y artesanías de la comunidad.',
    foto: '/img/casas/artes/principal.jpg',
    fotoAlt: 'Letrero de bienvenida a la Casa de Artes, comunidad otomí Las Moras',
    // ✎ Párrafos de arriba (debajo de la foto principal). Cada '...' es un párrafo.
    descripcion: [
      'La Casa de resguardo de Artes y Artesanías es un espacio para crear y para compartir lo que hacen las personas de Las Moras. Aquí se reúnen pinturas, murales, bordados y objetos hechos a mano que expresan cómo la comunidad ve su territorio y su cultura.',
      'Además de exponer, la casa organiza muestras al aire libre, donde las obras se cuelgan entre los árboles del bosque. Así el arte se acerca a quienes visitan la comunidad y se fortalece el orgullo por lo que se crea aquí.',
    ],
    // ✎ Texto que aparece debajo del título "Galería" (opcional; bórralo si no lo quieres)
    galeriaTexto: [
      'Algunas de las obras y espacios de la casa. Toca cualquier imagen para verla en grande.',
    ],
    // ✎ pie = título corto de la foto · texto = descripción más larga (opcional)
    galeria: [
      { src: '/img/casas/artes/artes1.jpg', alt: 'Salón con murales de colores, mariposas monarca y mesas con artesanías',
        pie: 'Sala de exposición',
        texto: 'Salón con murales de mariposas monarca, flores y corazones, donde se exhiben y venden artesanías hechas en la comunidad.' },
      { src: '/img/casas/artes/artes2.jpg', alt: 'Pintura de un cielo nocturno con la luna y planetas, colgada en un árbol',
        pie: 'Cielo nocturno',
        texto: 'Pintura de la luna y los planetas sobre un cielo oscuro, parte de una muestra al aire libre en el bosque.' },
      { src: '/img/casas/artes/artes3.jpg', alt: 'Pintura de un gato hecho con figuras geométricas, colgada en un árbol',
        pie: 'Gato geométrico',
        texto: 'Obra que forma la figura de un gato con triángulos y planos de color, en tonos azules, morados y verdes.' },
      { src: '/img/casas/artes/artes4.jpg', alt: 'Dos pinturas colgadas en un árbol al aire libre',
        pie: 'Muestra en el bosque',
        texto: 'Dos pinturas colgadas en un tronco: una escena de cocina y una obra abstracta de colores cálidos.' },
    ],
    ubicacion:  {
  referencia: 'Casa de resguardo de Artes y Artesanías. Consulta el mapa para llegar.',
  mapaUrl: 'https://www.google.com/maps?q=19.778204,-99.426154',
  embedUrl: 'https://www.google.com/maps?q=19.778204,-99.426154&output=embed',
},
  },
]
 
// Busca una casa por su clave. Regresa undefined si no existe.
export const buscarCasa = (clave) => CASAS.find((c) => c.clave === clave)