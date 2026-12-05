import type { Dictionary } from "./it";

const es: Dictionary = {
  nav: {
    links: [
      { href: "/#storia", label: "Historia" },
      { href: "/#prodotti", label: "Productos" },
      { href: "/#materie-prime", label: "Ingredientes" },
      { href: "/#solo-sicilia", label: "Solo Sicilia" },
      { href: "/#horeca", label: "Horeca" },
      { href: "/#contatti", label: "Contacto" },
    ],
    cta: "Tastalu — Pide ya",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    openCart: "Abrir carrito",
  },

  languagePicker: {
    eyebrow: "Bienvenida/o a MARÌ",
    title: "Elige tu idioma",
    subtitle: "Puedes cambiarlo cuando quieras.",
  },

  cookieBanner: {
    title: "Tu privacidad, ante todo",
    descriptionPre: "Usamos solo cookies técnicas necesarias para el funcionamiento del sitio (p. ej. el carrito). Con tu consentimiento, en el futuro podríamos usar también cookies estadísticas y de marketing para mejorar la experiencia. Puedes leer los detalles en nuestra",
    descriptionLink: "Política de cookies",
    necessaryLabel: "Necesarias",
    necessaryNote: "(siempre activas)",
    statisticsLabel: "Estadísticas",
    marketingLabel: "Marketing",
    acceptAll: "Aceptar todas",
    rejectAll: "Rechazar",
    customize: "Personalizar",
    savePreferences: "Guardar preferencias",
  },

  common: {
    aiDisclosureImages: "Imágenes generadas con inteligencia artificial, con fines ilustrativos.",
    aiDisclosureProducts: "Imágenes de los productos generadas con inteligencia artificial, con fines ilustrativos.",
  },

  hero: {
    kicker: "Campobello di Licata · Sicilia",
    claim: "Tastalu.",
    tagline: "Productos artesanales. Ingredientes sicilianos. Solo Sicilia.",
    ctaWhatsApp: "Pide por WhatsApp",
    ctaDiscover: "Descubre MARÌ",
    scrollAria: "Desplázate para descubrir más",
  },

  tastalu: {
    eyebrow: "Nuestro lema",
    title: "Tastalu",
    p1: "En Sicilia basta una palabra.",
    p2: "“Tastalu” significa “pruébalo”, “saboréalo”. Es esa palabra sencilla que se usa cuando quieres compartir algo bueno con alguien.",
    p3: "Para MARÌ se ha convertido en una invitación a algo más grande: descubrir un producto a través de la tierra de la que nace, los ingredientes con los que se elabora y las personas que siguen trabajándolos.",
    p4: "Tastalu. Saborea Sicilia.",
    marquee: ["TASTALU", "SICILIA", "INGREDIENTES", "TRADICIÓN"],
  },

  story: {
    eyebrow: "Nuestra historia",
    title: "Hay nombres que no necesitan explicación.",
    paragraphs: [
      "**MARÌ** es uno de ellos.",
      "Es un nombre que nos acompaña desde siempre. Una llamada sencilla, familiar, pronunciada tantas veces que ha acabado formando parte de nuestros recuerdos: *“Marì…”*",
      "Una palabra cotidiana, de esas que con el tiempo terminan guardando mucho más de lo que dicen.",
      "Y a menudo, justo después, llegaba una invitación. Cuando había algo bueno, algo recién hecho o simplemente algo que merecía la pena compartir, era natural decir: *“Marì, tastalu.”* Pruébalo. Saboréalo.",
      "MARÌ nace de aquí. De un recuerdo, pero sobre todo de una manera de entender la comida: **hacer algo bueno y tener enseguida ganas de que alguien lo pruebe.**",
      "Es el mismo espíritu que desde hace más de quince años acompaña nuestro trabajo en **Campobello di Licata**, donde nacimos como bar, pastelería y heladería.",
      "Hoy esa historia toma una forma nueva. MARÌ nace para continuar lo que siempre hemos hecho, pero con una elección aún más clara: **partir de nuestra tierra.**",
      "De las almendras, de la ricotta, de los cítricos, de la fruta, de las recetas y de las materias primas que Sicilia nos ofrece. Valorizarlas, transformarlas y contarlas a través de lo que sabemos hacer.",
      "Con la ambición de partir de Campobello di Licata y llevar, algún día, estos sabores también más lejos.",
      "**Solo Sicilia** es la elección. **TASTALU** es la invitación.",
      "Porque, al final, todo empezó así.",
    ],
    quote: "«Marì, tastalu.»",
    quoteGloss: "Pruébalo. Saboréalo.",
    quoteFooter: "Una historia de familia, convertida en una invitación a saborear Sicilia.",
  },

  soloSicilia: {
    eyebrow: "Nuestra filosofía",
    title: "Solo Sicilia.",
    p1: "Antes de buscar en otro sitio, miramos aquí.",
    p2: "MARÌ nace de la voluntad de poner en valor lo que nuestra tierra sabe producir. Ingredientes, recetas, productores y tradiciones sicilianas son el punto de partida de nuestros productos.",
    p3: "Cuando es posible, elegimos materias primas locales y cadenas de suministro cercanas, con el objetivo de construir con el tiempo productos cada vez más ligados a nuestra tierra.",
  },

  materiePrime: {
    eyebrow: "Los ingredientes",
    title: "Todo empieza aquí.",
    description: "Antes de buscar lejos, miramos a nuestro alrededor.",
    usedInPrefix: "Lo encuentras en",
    ingredients: {
      miele: {
        name: "Miel",
        origin: "Campobello di Licata · AG",
        story: "Miel local de sabor pleno y aromático, con delicadas notas florales y un dulzor que cambia según la floración.",
        usedIn: "Dulces tradicionales",
      },
      mandorle: {
        name: "Almendras",
        origin: "Campobello di Licata · AG",
        story: "Almendras de sabor intenso y textura crujiente. Un ingrediente sencillo, cultivado desde siempre en los campos que nos rodean.",
        usedIn: "Pastas de almendra, Frutta martorana",
      },
      pistacchio: {
        name: "Pistacho",
        origin: "Raffadali · AG",
        story: "Pistacho de sabor profundo y persistente, con notas naturalmente tostadas y un perfil aromático que no necesita correcciones.",
        usedIn: "Producciones actuales y futuras",
      },
      arance: {
        name: "Naranjas",
        origin: "Ribera · AG",
        story: "Dulces, jugosas e intensamente perfumadas. Naranjas que aportan a nuestras recetas toda la frescura de los naranjales de Ribera.",
        usedIn: "Tartas artesanales",
      },
      limoni: {
        name: "Limones",
        origin: "Siracusa · SR",
        story: "Piel rica en aceites esenciales, aroma intenso y una frescura nítida. Pocos ingredientes se reconocen con tanta facilidad.",
        usedIn: "Tartas artesanales",
      },
      farina: {
        name: "Harina",
        origin: "Provincia de Agrigento",
        story: "Harina de trigo cultivado en el territorio, elegida para dar a nuestras elaboraciones estructura, fragancia y un sabor auténtico.",
        usedIn: "Biscotti Regina, Zuccotti, Buccellati",
      },
      zucchine: {
        name: "Calabacines",
        origin: "Producción local",
        story: "Cultivados cerca de nosotros y recogidos siguiendo la temporada. Una materia prima sencilla, ligada a recetas que pertenecen a nuestra tradición.",
        usedIn: null as string | null,
      },
      fichi: {
        name: "Higos",
        origin: "Catania · CT",
        story: "Higos de pulpa blanda, carnosa y naturalmente dulce. Un sabor pleno que alcanza su mejor momento cuando la fruta está perfectamente madura.",
        usedIn: "Buccellati",
      },
    },
  },

  territorio: {
    eyebrow: "El territorio",
    title: "Aquí nacemos.",
    paragraph: "Desde un pequeño pueblo del interior de la provincia de Agrigento, lejos de las rutas turísticas, contamos una Sicilia agrícola y productiva: campos, tierra, personas y elaboraciones que continúan una tradición de quince años.",
    trail: [
      { label: "Campobello di Licata", detail: "Donde todo nace" },
      { label: "Agrigento", detail: "Nuestra provincia" },
      { label: "Sicilia", detail: "Nuestra materia prima" },
    ],
  },

  horeca: {
    eyebrow: "MARÌ para Horeca",
    title: "Tu producto. Hecho por nosotros.",
    p1Strong: "dulces, galletas y especialidades artesanales personalizadas",
    p1Rest: "para bares, hoteles, restaurantes, cafeterías y negocios que quieren ofrecer algo propio.",
    p2: "Partimos de las necesidades de tu local para crear un producto a medida: desde la receta hasta el formato, hasta la presentación y el packaging.",
    p3Pre: "Podemos personalizar productos ya presentes en el mundo MARÌ o desarrollar",
    p3Strong: "referencias dedicadas",
    p3Rest: ", pensadas exclusivamente para tu negocio.",
    p4: "Galletas para acompañar el café, pequeña pastelería, productos de desayuno, monoporciones, tartas, especialidades sicilianas o una receta creada juntos.",
    p5Pre: "Siempre con la misma filosofía:",
    p5Strong: "elaboración artesanal y una atención especial a los ingredientes sicilianos.",
    p6: "¿Tienes un producto en mente? Hablemos.",
    formName: "Nombre y apellidos",
    formLocation: "Localidad",
    formType: "Tipo de negocio",
    formTypePlaceholder: "Bar, hotel, restaurante, cafetería…",
    formMessage: "Mensaje",
    submitIdle: "Solicita una propuesta →",
    submitSending: "Enviando…",
    thanksTitle: "¡Gracias!",
    thanksBody: "Hemos recibido tu solicitud. Te responderemos lo antes posible para hablar de tu proyecto.",
    errorPre: "Algo ha salido mal. Vuelve a intentarlo o escríbenos directamente a",
  },

  newsletter: {
    label: "Newsletter",
    title: "10% en tu primer pedido.",
    subtitleInline: "Suscríbete y recibe enseguida por email el código de descuento para tu primer pedido de MARÌ.",
    subtitlePopup: "Suscríbete a la newsletter y recibe enseguida por email el código de descuento para tu primer pedido de MARÌ.",
    disclaimerInline: "Al suscribirte aceptas recibir comunicaciones de MARÌ. Sin spam, puedes darte de baja cuando quieras.",
    disclaimerPopup: "Sin spam, puedes darte de baja cuando quieras.",
    emailPlaceholder: "Tu email",
    submitIdle: "Suscribirme",
    submitSending: "Enviando…",
    thanks: "¡Gracias! Revisa tu email — tu código de descuento está en camino. 🍋",
    error: "Algo ha salido mal. Vuelve a intentarlo más tarde.",
    autoresponseTemplate: "¡Hola!\n\nGracias por suscribirte a la newsletter de MARÌ.\n\nAquí tienes tu código de descuento del 10% para tu primer pedido:\n\n{{CODE}}\n\nMencionalo cuando nos escribas por WhatsApp para pedir y te lo aplicamos enseguida.\n\nTastalu 🍋\nMARÌ — Solo Sicilia",
  },

  contact: {
    eyebrow: "Contacto",
    addressLabel: "Dirección",
    phoneLabel: "Teléfono / WhatsApp",
    emailInfoLabel: "Email — información y consultas",
    emailInfoNote: "Preguntas generales, colaboraciones Horeca, newsletter.",
    emailSupportLabel: "Email — atención al cliente",
    emailSupportNote: "Para quien ya ha realizado un pedido.",
    hoursLabel: "Horario",
    orderWhatsApp: "Pide por WhatsApp →",
    openingHours: [
      { day: "Lunes – Jueves", hours: "07:00 – 21:30" },
      { day: "Viernes – Sábado", hours: "07:00 – 23:00" },
      { day: "Domingo", hours: "08:00 – 21:30" },
    ],
  },

  footer: {
    rights: "Todos los derechos reservados",
    whatsApp: "WhatsApp",
    instagram: "Instagram",
    contacts: "Contacto",
    privacy: "Privacidad",
    cookie: "Cookies",
    terms: "Términos y condiciones",
  },

  products: {
    eyebrow: "Solo Sicilia",
    title: "Nuestros productos",
    description: "Cada producto nace de un ingrediente protagonista y de una elaboración artesanal, diaria, sin atajos.",
    worldImageCaption: "El mundo MARÌ, de un solo vistazo.",
    comingSoonLabel: "Próximamente",
    discoverPrefix: "Descubre",
    ingredientPrefix: "Materia prima protagonista:",
    groupLabels: {
      "Dolci tipici": "Dulces típicos",
      "Biscotti siciliani": "Galletas sicilianas",
      "Specialità Marì": "Especialidades MARÌ",
    },
    items: {
      "biscotti-regina": {
        name: "Biscotti Regina",
        description: "Galletas de pasta quebrada cubiertas de sésamo, tostado hasta volverse fragante. Un encuentro entre la fragilidad de la masa y el sabor intenso de la giuggiulena.",
        ingredient: "Sésamo y trigo siciliano",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Pequeños dulces de pasta quebrada con un relleno de almendras, calabaza confitada y canela. Una cubierta sencilla que, al romperse, revela todos sus aromas.",
        ingredient: "Antigua receta siciliana",
      },
      buccellati: {
        name: "Buccellati",
        description: "Pasta quebrada rellena de higos secos, almendras, cítricos y especias. Un dulce nacido de la despensa siciliana que se ha convertido en símbolo de las fiestas.",
        ingredient: "Higos y frutos secos",
      },
      "paste-di-mandorla": {
        name: "Pastas de almendra",
        description: "Almendras finamente trabajadas con azúcar para obtener una pasta suave y perfumada. De aquí nacen algunos de los dulces más icónicos de la pastelería siciliana.",
        ingredient: "Almendra siciliana",
      },
      "ciambelle-siciliane": {
        name: "Rosquillas sicilianas",
        description: "Rosquillas de masa dulce, doradas y fragantes, nacidas de antiguas recetas de las casas sicilianas. Sencillas a la vista, difíciles de olvidar.",
        ingredient: "Receta de la tradición",
      },
      "crostate-artigianali": {
        name: "Tartas artesanales",
        description: "Una pasta quebrada y friable que envuelve mermeladas sicilianas, preparadas con la fruta y los cítricos de nuestra tierra. Un clásico que cambia de sabor con cada estación.",
        ingredient: "Fruta siciliana",
      },
      "sbriciolata-ricotta": {
        name: "Sbriciolata de ricotta",
        description: "Pasta quebrada, muchas migas doradas y un relleno suave en el centro. Se parte, se comparte y es difícil quedarse en la primera porción.",
        ingredient: "Ricotta siciliana",
      },
      "frutta-martorana": {
        name: "Frutta martorana",
        description: "Pequeñas frutas modeladas a mano con pasta de almendra y pintadas una a una. Parecen recién cogidas, pero esconden un corazón completamente siciliano.",
        ingredient: "Almendra siciliana",
      },
      croccante: {
        name: "Croccante",
        description: "Almendras tostadas o pistacho, envueltos en caramelo y trabajados hasta quedar finos y crujientes. Pocos ingredientes, un bocado decidido — con el pistacho el sabor intenso llega enseguida, sin rodeos.",
        ingredient: "Almendra o pistacho siciliano",
      },
    },
  },
};

export default es;
