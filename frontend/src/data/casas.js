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
    nombre: 'Lengua Otomí',
    icono: '🗣️',
    resumen: 'Cuentos, leyendas y palabras en ñätho.',
    foto: '/img/casas/lengua/principal.jpg',
    fotoAlt: 'Casa de resguardo de la lengua otomí',
    descripcion: ['[Casa de resguardo de cuentos y leyendas.]'],
    galeria: [],
    ubicacion: {
  referencia: 'Casa de resguardo de Lengua Otomí. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/4QNwzaYg5J1e1zBi6',
  embedUrl: 'https://www.google.com/maps?q=19.802075,-99.412304&output=embed',
},
  },
  {
    clave: 'herbolaria',
    nombre: 'Herbolaria',
    icono: '🌿',
    resumen: 'Plantas medicinales y el saber de cómo usarlas.',
    foto: '/img/casas/herbolaria/principal.jpeg',
    fotoAlt: 'Casa de resguardo de herbolaria',
    descripcion: ['[Casa de resguardo de herbolaria]'],
    galeria: [{ src: '/img/casas/herbolaria/herbolaria1.jpg', alt: 'Una persona alcanzando una planta con la mano', pie: 'plantas medicinales' },
    { src: '/img/casas/herbolaria/herbolaria2.jpg', alt: 'Flores blancas con centro amarillo', pie: 'plantas medicinales' },
    { src: '/img/casas/herbolaria/herbolaria3.jpg', alt: 'Una persona entre las plantas del huerto', pie: 'plantas medicinales' },
    { src: '/img/casas/herbolaria/herbolaria4.jpg', alt: 'Ramas y plantas en el huerto', pie: 'plantas medicinales' },],
    ubicacion:{
  referencia: 'Casa de resguardo de Herbolaria. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/9JqP5BQnJfcd6UK77',
  embedUrl: 'https://www.google.com/maps?q=19.794986,-99.417078&output=embed',
},
  },
  {
    clave: 'textiles',
    nombre: 'Textiles',
    icono: '🧵',
    resumen: 'Bordados y tejidos con figuras de la tradición otomí.',
    foto: '/img/casas/textiles/principal.JPG',
    fotoAlt: 'Casa de resguardo de textiles',
    descripcion: ['[Casa de resguardo de textiles]'],
    galeria: [],
    ubicacion: {
  referencia: 'Casa de resguardo de Textiles. Consulta el mapa para llegar.',
  mapaUrl: 'https://maps.app.goo.gl/1xid1GwP3sX8GW3h6',
  embedUrl: 'https://www.google.com/maps?q=19.760214,-99.431050&output=embed',
},
  },
  {
    clave: 'artes',
    nombre: 'Artes',
    icono: '🎨',
    resumen: 'Música, danza y artesanías de la comunidad.',
    foto: '/img/casas/artes/principal.jpg',
    fotoAlt: 'Casa de resguardo de artes',
    descripcion: ['[Casa de resguardo de arte] '],
    galeria: [ { src: '/img/casas/artes/artes1.jpg', alt: 'Salón con pinturas y personas reunidas', pie: 'Exposición de cuadros' },
    { src: '/img/casas/artes/artes2.jpg', alt: 'Pintura de un paisaje nocturno colgada en un árbol', pie: 'Cuadro' },
    { src: '/img/casas/artes/artes3.jpg', alt: 'Pintura azul colgada en un árbol del bosque', pie: 'Cuadro' },
    { src: '/img/casas/artes/artes4.jpg', alt: 'Pinturas colgadas en un árbol al aire libre', pie: 'Cuadro' },],
    ubicacion:  {
  referencia: 'Casa de resguardo de Artes. Consulta el mapa para llegar.',
  mapaUrl: 'https://www.google.com/maps?q=19.778204,-99.426154',
  embedUrl: 'https://www.google.com/maps?q=19.778204,-99.426154&output=embed',
},
  },
]
 
// Busca una casa por su clave. Regresa undefined si no existe.
export const buscarCasa = (clave) => CASAS.find((c) => c.clave === clave)