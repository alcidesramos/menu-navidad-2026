// =====================================================================
//  MENÚ DE NAVIDAD - aquí se edita todo el contenido de la votación
// =====================================================================
//  - nombres: la lista de la familia (cada uno elige su nombre al entrar)
//  - categorias: cada pestaña de votación
//      multiple: false -> elige UNA opción      multiple: true -> varias
//      opciones: { nombre, foto }  (la foto va en la carpeta fotos/)
//  Para añadir un plato: copia una línea de opciones y cambia nombre/foto.
//  Para añadir una categoría (pasabocas, postres...): copia un bloque.
// =====================================================================

window.MENU = {
  titulo: "Menú de Navidad 2026",
  subtitulo: "Vota por lo que quieres comer esta Navidad 🎄",

  // Fotos de la familia que se ven arriba de la página (carpeta fotos/familia)
  fotosFamilia: [
    "fotos/familia/familia1.jpg",
    "fotos/familia/familia2.jpg",
    "fotos/familia/familia3.gif",
    "fotos/familia/familia4.jpg",
    "fotos/familia/familia5.jpg",
  ],

  nombres: [
    "JAVI ANGEL",
    "PIPE",
    "ANGELA",
    "SANTIAGO",
    "DANIA",
    "MAÑA",
    "WIWI",
    "JAVIER",
    "FABIAN",
    "ALCIDITO",
    "MONICA",
    "NURYAN",
    "JACKE",
  ],

  categorias: [
    {
      id: "proteina",
      titulo: "Proteína",
      emoji: "🍖",
      multiple: false,
      opciones: [
        { nombre: "Rollo de carne",                 foto: "fotos/proteinas/rollo-de-carne.jpg" },
        { nombre: "Costillas de cerdo",             foto: "fotos/proteinas/costillas-de-cerdo.jpg" },
        { nombre: "Filet mignon",                   foto: "fotos/proteinas/filet-mignon.jpg" },
        { nombre: "Lasaña mixta",                   foto: "fotos/proteinas/lasana-mixta.jpg" },
        { nombre: "Pavo al horno",                  foto: "fotos/proteinas/pavo-al-horno.jpg" },
        { nombre: "Pechuga gratinada con tocineta", foto: "fotos/proteinas/pechuga-gratinada-con-tocineta.jpg" },
        { nombre: "Posta cartagenera",              foto: "fotos/proteinas/posta-cartagenera.jpg" },
      ],
    },
    {
      id: "acompanantes",
      titulo: "Acompañantes",
      emoji: "🥔",
      multiple: true,
      opciones: [
        { nombre: "Arroz titoté",                    foto: "fotos/acompanantes/arroz-titote.jpg" },
        { nombre: "Canasta de patacones",            foto: "fotos/acompanantes/canasta-de-patacones.jpg" },
        { nombre: "Pan tostado con ajo y mantequilla", foto: "fotos/acompanantes/pan-tostado-ajo-mantequilla.jpg" },
        { nombre: "Papas criollas crocantes",        foto: "fotos/acompanantes/papas-criollas-crocantes.jpg" },
        { nombre: "Puré de papa",                    foto: "fotos/acompanantes/pure-papa.jpg" },
      ],
    },
    {
      id: "ensalada",
      titulo: "Ensalada",
      emoji: "🥗",
      multiple: false,
      opciones: [
        { nombre: "Ensalada de payaso",                          foto: "fotos/ensaladas/ensalada-de-payaso.jpg" },
        { nombre: "Frutas (mango, durazno, uva) con yogurt griego", foto: "fotos/ensaladas/frutas-yogurt-griego.jpg" },
        { nombre: "Guacamole",                                   foto: "fotos/ensaladas/guacamole.jpg" },
      ],
    },
    {
      id: "postre",
      titulo: "Postre",
      emoji: "🍰",
      multiple: false,
      opciones: [
        { nombre: "Natilla",     foto: "fotos/postres/natilla.jpg" },
        { nombre: "Pionono",     foto: "fotos/postres/pionono.jpg" },
        { nombre: "Tres leches", foto: "fotos/postres/tres-leches.jpg" },
      ],
    },
    {
      id: "pasabocas",
      titulo: "Pasabocas",
      emoji: "🥟",
      multiple: true,
      opciones: [
        { nombre: "Butifarra",          foto: "fotos/pasabocas/butifarra.jpg?v=2" },
        { nombre: "Chorizo",            foto: "fotos/pasabocas/chorizo.jpg?v=2" },
        { nombre: "Deditos de queso",   foto: "fotos/pasabocas/deditos-de-queso.jpg?v=2" },
        { nombre: "De Todito natural",  foto: "fotos/pasabocas/de-todito-natural.jpg?v=2" },
        { nombre: "De Todito picante",  foto: "fotos/pasabocas/de-todito-picante.jpg?v=2" },
        { nombre: "Doritos",            foto: "fotos/pasabocas/doritos.jpg?v=2" },
        { nombre: "Morcilla",           foto: "fotos/pasabocas/morcilla.jpg?v=2" },
      ],
    },
  ],
};
