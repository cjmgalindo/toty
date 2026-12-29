/* ============================================================
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
   Aquí están los datos de la tienda y todas las camisetas.
   ============================================================ */

const TIENDA = {
  // Número de WhatsApp con código de país, solo dígitos. Ejemplo: '51' + tu número.
  // Si lo dejas vacío, el botón de WhatsApp no aparece.
  whatsapp: '51981577393',

  // Camiseta grande de la portada: su id y la foto (horizontal).
  portada: { camiseta: 'liverpool-negra', foto: 'img/portada.jpg' },

  // Fotos de los dos bloques de la portada.
  fotoClubes: 'img/camisetas/manchester-united-negra/modelo.jpg',
  fotoSelecciones: 'img/camisetas/espana-1994/modelo.jpg',

  // Notas que aparecen dentro de cada camiseta
  notas: [
    'Imágenes referenciales.',
    'Tallas exactas. Algunos prefieren pedir una talla más.'
  ]
};

/* ------------------------------------------------------------
   PARA AGREGAR UNA CAMISETA
   1. Crea una carpeta en img/camisetas/ con el id de la camiseta
      y pon ahí sus fotos.
   2. Copia un bloque completo, desde { hasta }, pégalo al final
      de la lista y cambia los datos.
   3. Revisa que haya una coma entre un bloque y otro.

   id       sin espacios, tildes ni ñ; no se puede repetir
   tipo     'club' o 'seleccion'
   color    para el filtro: 'negro', 'blanco', 'rojo', 'azul', 'verde',
            'amarillo', 'celeste', 'rosado', 'morado', 'naranja' o 'gris'
   precio   por ejemplo 'S/ 120'. Vacío = no se muestra
   tallas   por ejemplo ['S', 'M', 'L', 'XL']. Vacío = no se muestra
   nueva    true muestra la etiqueta "Nueva"; false no
   fotos    la primera es la camiseta, la segunda el modelo;
            puedes poner todas las que quieras
   ------------------------------------------------------------ */

const CAMISETAS = [
  {
    id: 'fc-bayern-verde',
    equipo: 'FC Bayern',
    version: 'verde',
    tipo: 'club',
    color: 'verde',
    codigo: 'BAY-V',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/fc-bayern-verde/camiseta.webp',
      'img/camisetas/fc-bayern-verde/modelo.jpg',
      'img/camisetas/fc-bayern-verde/detalle.jpg'
    ]
  },
  {
    id: 'fc-bayern-roja',
    equipo: 'FC Bayern',
    version: 'roja',
    tipo: 'club',
    color: 'rojo',
    codigo: 'BAY-V',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/fc-bayern-roja/camiseta.webp',
      'img/camisetas/fc-bayern-roja/modelo.jpg',
      'img/camisetas/fc-bayern-roja/detalle.jpg'
    ]
  },
  {
    id: 'manchester-united-roja',
    equipo: 'Manchester United',
    version: 'roja',
    tipo: 'club',
    color: 'rojo',
    codigo: 'MUN-R',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/manchester-united-roja/camiseta.webp',
      'img/camisetas/manchester-united-roja/modelo.jpg',
      'img/camisetas/manchester-united-roja/detalle.jpg'
    ]
  },
  {
    id: 'manchester-united-negra',
    equipo: 'Manchester United',
    version: 'negra',
    tipo: 'club',
    color: 'negro',
    codigo: 'MUN-N',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/manchester-united-negra/camiseta.webp',
      'img/camisetas/manchester-united-negra/modelo.jpg',
      'img/camisetas/manchester-united-negra/detalle.jpg'
    ]
  },
  {
    id: 'real-madrid-celeste',
    equipo: 'Real Madrid',
    version: 'celeste',
    tipo: 'club',
    color: 'celeste',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/real-madrid-celeste/camiseta.webp',
      'img/camisetas/real-madrid-celeste/modelo.jpg'
    ]
  },
  {
    id: 'juventus-verde',
    equipo: 'Juventus',
    version: 'verde',
    tipo: 'club',
    color: 'verde',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/juventus-verde/camiseta.webp',
      'img/camisetas/juventus-verde/modelo.jpg',
      'img/camisetas/juventus-verde/detalle.jpg'
    ]
  },
  {
    id: 'juventus-azul',
    equipo: 'Juventus',
    version: 'azul',
    tipo: 'club',
    color: 'azul',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/juventus-azul/camiseta.webp',
      'img/camisetas/juventus-azul/modelo.jpg',
      'img/camisetas/juventus-azul/detalle.jpg'
    ]
  },
  {
    id: 'arsenal-roja',
    equipo: 'Arsenal',
    version: 'roja',
    tipo: 'club',
    color: 'rojo',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/arsenal-roja/camiseta.webp',
      'img/camisetas/arsenal-roja/modelo.jpg',
      'img/camisetas/arsenal-roja/detalle.jpg'
    ]
  },
  {
    id: 'boca-azul',
    equipo: 'Boca',
    version: 'azul',
    tipo: 'club',
    color: 'azul',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/boca-azul/camiseta.webp',
      'img/camisetas/boca-azul/modelo.jpg',
      'img/camisetas/boca-azul/detalle.jpg'
    ]
  },
  {
    id: 'espana-1994',
    equipo: 'España',
    version: '1994',
    tipo: 'seleccion',
    color: 'rojo',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/espana-1994/camiseta.webp',
      'img/camisetas/espana-1994/modelo.jpg',
      'img/camisetas/espana-1994/detalle.jpg'
    ]
  },
  {
    id: 'argentina-1994',
    equipo: 'Argentina',
    version: '1994',
    tipo: 'seleccion',
    color: 'azul',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/argentina-1994/camiseta.webp',
      'img/camisetas/argentina-1994/modelo.jpg',
      'img/camisetas/argentina-1994/detalle.jpg'
    ]
  },
  {
    id: 'bayern-alterna-blanco-26-27',
    equipo: 'Bayern alterna',
    version: 'blanco 26/27',
    tipo: 'club',
    color: 'blanco',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: false,
    fotos: [
      'img/camisetas/bayern-alterna-blanco-26-27/camiseta.webp',
      'img/camisetas/bayern-alterna-blanco-26-27/modelo.jpg',
      'img/camisetas/bayern-alterna-blanco-26-27/detalle.jpg'
    ]
  },
  {
    id: 'liverpool-negra',
    equipo: 'Liverpool',
    version: 'negra',
    tipo: 'club',
    color: 'negro',
    codigo: '',
    precio: '',
    tallas: [],
    nueva: true,
    fotos: [
      'img/camisetas/liverpool-negra/camiseta.webp',
      'img/camisetas/liverpool-negra/modelo.jpg',
      'img/camisetas/liverpool-negra/detalle.jpg'
    ]
  }
];
