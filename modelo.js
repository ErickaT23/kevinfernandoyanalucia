/* Two Design · Datos propios de este modelo de invitación (Nácar de Orquídeas).
   Cada modelo tiene su propio modelo.js: qué secciones se pueden apagar, los datos de ejemplo,
   los íconos del itinerario, las tipografías y las partes que no se editan como texto.
   El admin, el panel y contenido.js son iguales en todos los modelos. */
window.T2D_MODELO = {
  nombre: "Nácar de Orquídeas",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#wall,#dots,#tl,.cd,#gName,#gPass,#gWord,#gateName,#stTxt,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Portada", inicio: "Inicio", bienvenida: "Bienvenida", 
    cuenta: "Cuenta regresiva", ceremonia: "Ceremonia", recepcion: "Recepción", itinerario: "Itinerario",
    dress: "Código de vestimenta", playlist: "Playlist",
    galeria: "Galería", album: "Álbum digital", gifts: "Lluvia de sobres", deseos: "Buenos deseos", rsvp: "Confirmación", cierre: "Cierre", raspa: "Raspa y descubre"
  },

  /* Secciones que se pueden encender o apagar (off: true = empieza apagada) */
  SECTIONS: [
    { k: "cuenta", sel: "#cuenta", name: "Cuenta regresiva" },
    { k: "raspa", sel: "#raspa", name: "Raspa y descubre" },
    { k: "ceremonia", sel: "#ceremonia", name: "Ceremonia" },
    { k: "recepcion", sel: "#recepcion", name: "Recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario", off: true },
    { k: "vestimenta", sel: "section.dress", name: "Código de vestimenta" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "galeria", sel: "#galeria", name: "Galería de fotos" },
    { k: "album", sel: "#album", name: "Álbum digital" },
    { k: "regalos", sel: "section.gifts", name: "Lluvia de sobres" },
    { k: "deseos", sel: "#deseos", name: "Buenos deseos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Íconos disponibles para el itinerario (dibujados en index.html) */
  ICONS: ["iglesia", "anillos", "brindis", "cena", "pastel", "marimba"],

  /* Tipografías que se pueden elegir en el admin (la primera de cada lista es la original del diseño) */
  FONTS_TITLE: [
    { id: "pinyon", name: "Pinyon Script (original)", css: '"Pinyon Script",cursive', gf: "Pinyon+Script" },
    { id: "greatvibes", name: "Great Vibes", css: '"Great Vibes",cursive', gf: "Great+Vibes" },
    { id: "parisienne", name: "Parisienne", css: "Parisienne,cursive", gf: "Parisienne" },
    { id: "alexbrush", name: "Alex Brush", css: '"Alex Brush",cursive', gf: "Alex+Brush" },
    { id: "allura", name: "Allura", css: "Allura,cursive", gf: "Allura" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" },
    { id: "cormorant", name: "Cormorant Garamond", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,500;0,600;1,500" }
  ],
  FONTS_BODY: [
    { id: "jost", name: "Jost (original)", css: "Jost,Arial,sans-serif", gf: "Jost:wght@300;400;500" },
    { id: "cormorant", name: "Cormorant Garamond", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "ebgaramond", name: "EB Garamond", css: '"EB Garamond",Georgia,serif', gf: "EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "lora", name: "Lora", css: "Lora,Georgia,serif", gf: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "montserrat", name: "Montserrat", css: "Montserrat,Arial,sans-serif", gf: "Montserrat:ital,wght@0,300;0,400;0,500;1,400" },
    { id: "josefin", name: "Josefin Sans", css: '"Josefin Sans",Arial,sans-serif', gf: "Josefin+Sans:ital,wght@0,300;0,400;0,600;1,400" }
  ],

  /* Datos de esta boda (lo que se edite en el admin los reemplaza) */
  DEF_DATOS: {
    novios: "Kevin & Ana Lucía",
    iniciales: { a: "K", b: "A" },
    fecha: "2027-01-23T16:30",
    fechaLimite: "2027-01-09",
    lugar: "Basílica de Nuestra Señora del Rosario, Templo de Santo Domingo, zona 1, Ciudad de Guatemala",
    album: "https://drive.google.com/drive/folders/1NgpqrojZ6reT9XaOpPf5su4vJxAXOR-l?usp=drive_link",
    banco: { banco: "", tipo: "", cuenta: "", nombre: "" },
    itinerario: [
      { hora: "4:30", ampm: "p.m.", titulo: "Ceremonia", detalle: "Basílica del Rosario, Santo Domingo", icono: "iglesia" },
      { hora: "7:00", ampm: "p.m.", titulo: "Recepción", detalle: "Teatro Abril", icono: "brindis" }
    ],
    frases: {
      nosVemos: "Nos vemos el 23 de enero.",
      graciasNo: "Recibimos tu respuesta. ¡Te llevaremos en el corazón!",
      hoyTitulo: "¡Hoy es el gran día!",
      hoyTexto: "Te esperamos a las 4:30 p.m. en la Basílica del Rosario, Santo Domingo",
      despuesTitulo: "¡Gracias por celebrar con nosotros!",
      despuesTexto: "Comparte tus fotos y videos de la boda en nuestro álbum digital"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la boda · título de la cuenta regresiva",
    hoyTexto: "El día de la boda · texto",
    despuesTitulo: "Después de la boda · título",
    despuesTexto: "Después de la boda · texto"
  }
};
