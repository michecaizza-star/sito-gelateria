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
    comingSoon: ["Helados", "Granizados", "Brioche", "Productos de temporada"],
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
        conservation: "En lugar fresco y seco, en un recipiente hermético, lejos de fuentes de calor y humedad.",
        story: "El protagonista no es la galleta: es la semilla. El sésamo, llamado en Sicilia **giuggiulena**, llegó de lejos a través de las antiguas rutas del Mediterráneo y, una vez entrado en la cocina de la isla, encontró sitio prácticamente en todas partes.\n\nEn Palermo acaba incluso sobre una galleta de pasta quebrada — pero no como decoración: por todo alrededor. Cada galleta se pasa por el sésamo antes de entrar al horno; el calor lo tuesta y desprende ese aroma que llega antes incluso que el primer bocado.\n\nEn Palermo se llaman *reginelle*, mientras que en siciliano se conocen como *viscotti ca gigiulena*: galletas con sésamo.\n\n*Una historia pequeña, pero muy bonita. Porque cuenta algo típicamente siciliano: coger algo llegado de lejos y hacerlo tan propio que casi se olvida que en su día venía de otro lugar.*",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Pequeños dulces de pasta quebrada con un relleno de almendras, calabaza confitada y canela. Una cubierta sencilla que, al romperse, revela todos sus aromas.",
        ingredient: "Antigua receta siciliana",
        conservation: "En lugar fresco y seco, en un recipiente hermético, lejos de fuentes de calor y humedad.",
        story: "Aquí la historia no habla de Florencia ni del zuccotto renacentista: habla de **zuccata**. En Sicilia la calabaza se transforma lentamente — confitada, dejada reposar, hecha suave, brillante e intensamente dulce — y luego se encuentra con lo que la repostería siciliana conoce bien: almendras y canela.\n\nEl relleno se envuelve en la pasta quebrada y nace uno de esos dulces que, a primera vista, parecen sencillos. Pero el nombre ya cuenta lo que esconden: lo partes y encuentras la calabaza confitada, la almendra, el aroma de la canela.\n\nNo es un dulce nacido para sorprender por su apariencia. Es lo contrario.\n\n*Es uno de esos dulces sicilianos que te obligan a romper la superficie para descubrir la historia que hay dentro.*",
      },
      buccellati: {
        name: "Buccellati",
        description: "Pasta quebrada rellena de higos secos, almendras, cítricos y especias. Un dulce nacido de la despensa siciliana que se ha convertido en símbolo de las fiestas.",
        ingredient: "Higos y frutos secos",
        conservation: "En lugar fresco y seco, en un recipiente hermético; una vez abierto el envase, consumir preferiblemente en pocos días.",
        story: "Mucho antes de que el buccellato se convirtiera en un dulce siciliano de Navidad, existía el **buccellatum** romano: un pan sencillo, seco, hecho para durar. Lo llevaban consigo los legionarios, lo comían los navegantes — debía ser fácil de transportar y, sobre todo, no estropearse rápidamente. El nombre mismo viene de *buccella*, bocado.\n\nLuego ese pan atraviesa los siglos y llega a Sicilia, y aquí cambia por completo de vida: la masa se enriquece y entran los sabores de la despensa — higos secos, almendras, nueces, cortezas de cítricos, especias.\n\nLo que nació para acompañar un viaje se convierte en el dulce de las fiestas: de pan de viaje a dulce para poner en el centro de la mesa.\n\n*No es una mala evolución.*",
      },
      "paste-di-mandorla": {
        name: "Pastas de almendra",
        description: "Almendras finamente trabajadas con azúcar para obtener una pasta suave y perfumada. De aquí nacen algunos de los dulces más icónicos de la pastelería siciliana.",
        ingredient: "Almendra siciliana",
        conservation: "En lugar fresco y seco, en un recipiente hermético a temperatura ambiente.",
        story: "Antes de convertirse en una galleta, la almendra hizo un viaje. Las técnicas de elaboración de los frutos secos y del azúcar llegan a Sicilia también a través de la cultura árabe; luego entran en los conventos, donde las monjas transforman ese conocimiento en un verdadero arte.\n\nAlmendras finamente molidas, azúcar, agua: nada más. Y sin embargo, de esa masa nace todo un mundo. La pasta se modela, se colorea, se transforma en frutas, corderitos, dulces de las fiestas — se convierte incluso en el revestimiento de la cassata.\n\nEn Palermo, el trabajo de las monjas de la **Martorana** es tan importante que el nombre del convento acaba convirtiéndose en el nombre mismo del producto.\n\n*Una almendra, por sí sola, todavía no contaba nada: fue la mano del hombre la que le enseñó cuántas historias podía llegar a ser.*",
      },
      "ciambelle-siciliane": {
        name: "Rosquillas sicilianas",
        description: "Rosquillas de masa dulce, doradas y fragantes, nacidas de antiguas recetas de las casas sicilianas. Sencillas a la vista, difíciles de olvidar.",
        ingredient: "Receta de la tradición",
        conservation: "A temperatura ambiente en recipiente cerrado; se recomienda consumir preferiblemente en 2-3 días para apreciar mejor su suavidad.",
        story: "Esta es la historia que mantendría más cerca de las personas, porque las rosquillas no pertenecen a las grandes mesas de los reyes: pertenecen a las casas. A las recetas que pasaban de una madre a una hija, de una abuela a una nieta, a menudo sin llegar nunca a escribirse.\n\nUna rosquilla sencilla, preparada con ingredientes que una familia podía tener en casa — y precisamente por eso cada pueblo podía tener la suya. La forma de anillo, el aroma recién salida del horno, la textura seca que la hacía perfecta para conservar.\n\nNo era un dulce para fotografiar. Era un dulce para tener en la despensa, y quizá alguien llegaba a casa, abría el recipiente y cogía una sin ni siquiera preguntar.\n\n*Porque algunas recetas no se convierten en tradición cuando acaban en los libros: se convierten en tradición cuando ya nadie siente la necesidad de preguntar quién las inventó.*",
      },
      "crostate-artigianali": {
        name: "Tartas artesanales",
        description: "Una pasta quebrada y friable que envuelve mermeladas sicilianas, preparadas con la fruta y los cítricos de nuestra tierra. Un clásico que cambia de sabor con cada estación.",
        ingredient: "Fruta siciliana",
        conservation: "A temperatura ambiente en recipiente cerrado durante 2-3 días; una vez cortadas, se recomienda conservarlas en el frigorífico.",
        story: "En 1570, en Roma, el cocinero **Bartolomeo Scappi** publica *Opera*, uno de los recetarios más importantes del Renacimiento. Entre sus páginas hay todo un capítulo dedicado a las tartas — y aquí llega la sorpresa: esas tartas no eran necesariamente dulces. Scappi las preparaba con setas, fruta, quesos, carne, especias, azúcar; algunas estaban cubiertas con tiras de pasta, igual que las que reconocemos todavía hoy.\n\nLa tarta, por tanto, no nace como el dulce de mermelada del domingo: nace mucho antes, como una idea — una pasta que envuelve algo.\n\nLuego los siglos hacen el resto. La fruta ocupa el lugar de la carne, llegan las confituras y las cremas, la pasta se vuelve quebradiza, y aquella vieja idea renacentista llega hasta nuestras mesas.\n\n*Una tarta cambia de relleno, pero nunca cambia su forma de contar lo que hay dentro.*",
      },
      "sbriciolata-ricotta": {
        name: "Sbriciolata de ricotta",
        description: "Pasta quebrada, muchas migas doradas y un relleno suave en el centro. Se parte, se comparte y es difícil quedarse en la primera porción.",
        ingredient: "Ricotta siciliana",
        conservation: "En el frigorífico, por la presencia de ricotta fresca; consumir en 2-3 días desde la compra.",
        story: "Esta historia, en realidad, comienza lejos de Sicilia. En el campo mantuano, mucho antes de llegar a las mesas elegantes, existía una tarta humilde hecha con lo que había: harina de maíz, grasas y frutos secos. Era irregular, tosca, y sobre todo se rompía.\n\nLuego la receta llega a la corte de los Gonzaga, antes del siglo XVII: los ingredientes se refinan, entran almendras, azúcar y harina blanca. Pero la tarta mantiene su carácter — no se corta en porciones perfectas, se parte.\n\nEl nombre mismo viene de **brìsa**, \"miga\" en el dialecto mantuano.\n\n*Resulta curioso pensar que una preparación nacida en las cocinas campesinas llegara a la corte de los nobles sin perder su característica más importante: seguir desmigándose entre las manos.*",
      },
      "frutta-martorana": {
        name: "Frutta martorana",
        description: "Pequeñas frutas modeladas a mano con pasta de almendra y pintadas una a una. Parecen recién cogidas, pero esconden un corazón completamente siciliano.",
        ingredient: "Almendra siciliana",
        conservation: "En lugar fresco y seco, en recipiente cerrado; se conserva bien incluso durante varias semanas.",
        story: "Hay una leyenda que parece sacada de un cuento. Palermo, un convento, finales de otoño: llega la noticia de que un soberano quiere ver el maravilloso jardín de las monjas de la **Martorana**. Pero es la estación equivocada — los árboles están desnudos, la fruta ya no está.\n\nY entonces las monjas hacen algo impensable: cogen almendras y azúcar y empiezan a modelar la pasta. Naranjas, limones, higos, peras — las colorean una a una y las cuelgan de los árboles. Desde lejos, el jardín parece haber vuelto de repente a la vida. Solo al acercarse se descubre el engaño: no era fruta, era pasta de almendra.\n\nLa historia es una leyenda, pero el vínculo con los monasterios palermitanos y la tradición de la pasta de almendra es antiguo y está documentado.\n\n*Y todavía hoy la Martorana está ligada a la Festividad de los Difuntos, cuando esas pequeñas frutas vuelven a llenar las pastelerías sicilianas.*",
      },
      croccante: {
        name: "Croccante",
        description: "Almendras tostadas o pistacho, envueltos en caramelo y trabajados hasta quedar finos y crujientes. Pocos ingredientes, un bocado decidido — con el pistacho el sabor intenso llega enseguida, sin rodeos.",
        ingredient: "Almendra o pistacho siciliano",
        conservation: "En lugar fresco y seco, en un recipiente hermético, lejos de la humedad.",
        story: "Antes de ser un dulce, el croccante era sobre todo una manera inteligente de conservar: frutos secos, miel o azúcar, ingredientes preciados, nutritivos y capaces de durar. En Sicilia esta tradición se encuentra también con la herencia de la cocina árabe — es de ese mundo de donde se hace remontar la **cubaita**, el croccante tradicional de la isla, cuyo nombre está relacionado con el árabe *qubbayt*.\n\nLuego llega el fuego. El azúcar o la miel se convierten en caramelo, los frutos secos se incorporan, todo se extiende rápidamente antes de que endurezca — y lo que momentos antes era blando se convierte en una lámina crujiente.\n\n*Es casi una pequeña magia de la cocina antigua: calor, azúcar y frutos secos, tres cosas sencillas, transformadas en algo que resiste al paso del tiempo.*",
      },
    },
  },

  legal: {
    backToHome: "← Volver a la página de inicio",
    cookiePolicyLabel: "Política de cookies",
    privacyPolicyLabel: "Política de privacidad",
    termsLabel: "Términos y Condiciones de Venta",
    privacyNoticeLabel: "política de privacidad",
    privacy: {
      title: "Política de privacidad",
      lastUpdated: "Última actualización: 14 de septiembre de 2026",
      s1: {
        heading: "1. Responsable del tratamiento",
        body: "El Responsable del tratamiento de los datos personales recogidos a través de este sitio es {{COMPANY}}, con sede legal en {{ADDRESS}} — N.I.F./IVA {{VAT}}. Para cualquier solicitud relativa a tus datos personales puedes escribir a {{EMAIL}}.",
      },
      s2: {
        heading: "2. Qué datos recogemos y por qué",
        intro: "Solo recogemos los datos que nos facilitas directamente al rellenar un formulario en el sitio. No utilizamos cookies de perfilado ni recogemos datos de navegación con fines estadísticos o publicitarios (consulta nuestra {{COOKIE_LINK}}).",
        items: [
          { term: "Pedidos", body: "nombre, apellidos, teléfono, dirección de envío y posibles notas, recogidos en el momento de la compra para gestionar el pedido y organizar la entrega. Base jurídica: ejecución de un contrato (art. 6.1.b RGPD)." },
          { term: "Perfil regalo (opcional)", body: "si eliges personalizar un pedido como regalo, nombre, edad aproximada, ciudad y un breve relato que nos dejes, usados solo para preparar la personalización solicitada. Base jurídica: consentimiento, prestado al rellenar voluntariamente el formulario (art. 6.1.a RGPD)." },
          { term: "Newsletter", body: "dirección de email, recogida para enviarte el código de descuento de bienvenida y, si lo deseas, comunicaciones promocionales posteriores. Base jurídica: consentimiento (art. 6.1.a RGPD); puedes revocarlo en cualquier momento a través del enlace presente en cada email o escribiéndonos." },
          { term: "Solicitudes Horeca", body: "nombre, localidad, tipo de actividad y mensaje, recogidos a través del formulario dedicado para responder a solicitudes de colaboración comercial. Base jurídica: medidas precontractuales a petición tuya (art. 6.1.b RGPD)." },
        ],
      },
      s3: {
        heading: "3. Pedidos por WhatsApp",
        body: "Si completas el pedido mediante el botón \"Pide por WhatsApp\", el resumen del pedido y los datos de envío que has introducido se incluyen en un mensaje que se abre en tu aplicación de WhatsApp: eres tú quien lo envía directamente a nuestro número, como harías con cualquier otro contacto. Ese mensaje permanece en la conversación de WhatsApp entre tú y nosotros, sujeta a la política de privacidad de WhatsApp (WhatsApp Ireland Limited, grupo Meta).",
      },
      s4: {
        heading: "4. A quién comunicamos tus datos",
        body: "Este sitio se publica como sitio estático, sin servidor ni base de datos propios: no guardamos tus datos en nuestros sistemas. Los datos que envías a través de los formularios del sitio (newsletter, perfil regalo, solicitudes Horeca) se entregan a nuestra casilla de email a través de un servicio externo de reenvío de formularios (formsubmit.co), que actúa como encargado del tratamiento limitadamente a esta actividad de transmisión. Si pagas con PayPal, los datos necesarios para la transacción son tratados directamente por PayPal (Europe) S.à r.l. et Cie, S.C.A., según su {{PAYPAL_LINK}}; nunca vemos ni conservamos el número de tu tarjeta ni los datos de tu cuenta PayPal. No vendemos ni cedemos tus datos a terceros con fines de marketing.\n\nAlgunos de estos proveedores (formsubmit.co, PayPal, WhatsApp/Meta) pueden tratar los datos también fuera del Espacio Económico Europeo; en ese caso, la transferencia se realiza sobre la base de las garantías previstas en los artículos 44 y siguientes del RGPD (p. ej. cláusulas contractuales tipo adoptadas por el proveedor).",
      },
      s5: {
        heading: "5. Durante cuánto tiempo conservamos los datos",
        body: "Los datos de envío (nombre, teléfono, dirección, notas) permanecen guardados temporalmente en tu navegador solo durante el checkout y se eliminan automáticamente en cuanto se envía el pedido. Los datos transmitidos por email a través de los formularios del sitio se conservan en nuestra casilla de correo durante el tiempo necesario para atender la solicitud o el pedido y, para los pedidos, durante el periodo previsto por las obligaciones fiscales y contables aplicables. La suscripción a la newsletter permanece activa hasta que revoques tu consentimiento.",
      },
      s6: {
        heading: "6. Tus derechos",
        body: "Como interesado puedes, en cualquier momento, solicitar el acceso a tus datos personales, su rectificación o supresión, la limitación del tratamiento, oponerte al tratamiento o solicitar su portabilidad, escribiendo a {{EMAIL}}. Además, tienes derecho a presentar una reclamación ante la Autoridad de Protección de Datos italiana ({{GARANTE_LINK}}) si consideras que el tratamiento infringe la normativa aplicable.",
      },
      s7: {
        heading: "7. Suministro de los datos",
        body: "El suministro de los datos solicitados durante el checkout es necesario para completar el pedido: sin ellos no podemos enviar los productos. El suministro de datos para la newsletter, el perfil regalo y las solicitudes Horeca es, en cambio, opcional: puedes usar el sitio y comprar sin facilitarlos.",
      },
      s8: {
        heading: "8. Seguridad",
        body: "El sitio se sirve exclusivamente a través de HTTPS. Nunca gestionamos ni almacenamos datos de pago (número de tarjeta, CVV): estos son tratados directamente por los circuitos de pago (PayPal, y en el futuro Nexi) según sus estándares de seguridad, entre ellos el protocolo PCI-DSS.",
      },
      s9: {
        heading: "9. Cambios en este aviso",
        body: "Podemos actualizar periódicamente este aviso, por ejemplo en caso de nuevos servicios o proveedores. La fecha de la última actualización se indica en la parte superior de la página.",
      },
      s10: {
        heading: "10. Contacto",
        body: "Para cualquier pregunta sobre esta Política de privacidad o sobre el tratamiento de tus datos, escríbenos a {{EMAIL}}. Para las cookies y el almacenamiento local del navegador, consulta nuestra {{COOKIE_LINK}}.",
      },
    },
    cookie: {
      title: "Política de cookies",
      lastUpdated: "Última actualización: 3 de septiembre de 2026",
      managePreferencesButton: "Gestionar preferencias de cookies",
      s1: {
        heading: "Qué son las cookies",
        body: "Las cookies son pequeños archivos de texto que los sitios visitados envían al dispositivo del usuario, donde se almacenan para ser retransmitidos a los mismos sitios en la próxima visita. Aquí, con \"cookie\" nos referimos, de forma más general, también a otras tecnologías de almacenamiento local como el localStorage del navegador, que este sitio usa para algunas funcionalidades.",
      },
      s2: {
        heading: "Cookies técnicas (siempre activas)",
        intro: "Este sitio utiliza exclusivamente almacenamiento local (localStorage) estrictamente necesario para el funcionamiento de sus funcionalidades básicas, por lo que la normativa no requiere el consentimiento previo del usuario:",
        items: [
          { term: "Carrito", body: "memoriza los productos añadidos al carrito, para no perderlos al pasar de una página a otra del sitio." },
          { term: "Datos de envío y nota del pedido", body: "durante el checkout, nombre, teléfono, dirección y una posible nota se guardan temporalmente en tu dispositivo para no tener que volver a escribirlos si vuelves atrás. Se eliminan automáticamente en cuanto se envía el pedido (por WhatsApp o PayPal)." },
          { term: "Código de descuento", body: "recuerda un posible código de descuento aplicado al carrito." },
          { term: "Preferencias del popup de newsletter", body: "recuerda si ya has visto o cerrado el popup de suscripción, para no mostrártelo repetidamente." },
          { term: "Elección sobre cookies", body: "memoriza las preferencias expresadas a través del banner de cookies (qué categorías has aceptado), para no solicitarlas en cada visita." },
        ],
      },
      s3: {
        heading: "Cookies estadísticas y de marketing",
        body: "Por el momento este sitio no instala cookies estadísticas (p. ej. análisis del tráfico) ni de marketing/perfilado, y no utiliza píxeles o scripts de terceros con fines publicitarios. Si en el futuro tuviéramos que introducirlas, actualizaremos esta página y solicitaremos tu consentimiento previo mediante el banner de cookies, que siempre podrás modificar desde el botón \"Gestionar preferencias de cookies\" de arriba.",
      },
      s4: {
        heading: "Cookies de terceros — PayPal",
        body: "Si eliges pagar con PayPal, el formulario de pago lo proporciona directamente PayPal y está incorporado en la página de checkout: PayPal puede instalar sus propias cookies técnicas y de seguridad necesarias para completar el pago, según su {{PAYPAL_LINK}}. Estas cookies solo se cargan cuando seleccionas PayPal como método de pago, no durante la navegación normal del sitio.",
      },
      s5: {
        heading: "Enlaces y servicios externos",
        body: "El sitio incluye enlaces a WhatsApp, Instagram y Facebook: se trata de simples enlaces que abren los respectivos servicios en una nueva pestaña, sin incorporar widgets o contenidos de estas plataformas en las páginas, por lo que no instalan cookies propias a menos que los visites directamente. Distinto es el caso de PayPal, descrito arriba, y del envío de los formularios (newsletter, solicitudes Horeca): por cómo funciona el sitio (sin servidor propio), estos formularios se entregan a través de un proveedor externo — detalles en nuestra {{PRIVACY_LINK}}.",
      },
      s6: {
        heading: "Cómo gestionar las preferencias",
        body: "Puedes modificar en cualquier momento tu elección usando el botón \"Gestionar preferencias de cookies\" en la parte superior de esta página, o eliminar los datos de navegación guardados por el sitio directamente desde la configuración de tu navegador.",
      },
      s7: {
        heading: "Contacto",
        body: "Para cualquier pregunta sobre esta Política de cookies, puedes escribirnos a {{EMAIL}}. Para información sobre el tratamiento de datos personales, consulta nuestra {{PRIVACY_LINK}}.",
      },
    },
    termini: {
      title: "Términos y Condiciones de Venta",
      lastUpdated: "Última actualización: 14 de septiembre de 2026",
      s1: {
        heading: "1. Objeto",
        body: "Las presentes Condiciones Generales de Venta regulan la compra de los productos ofrecidos en el sitio MARÌ por parte de clientes consumidores, de conformidad con el Código de Consumo italiano (Codice del Consumo, Decreto Legislativo 206/2005) y el Decreto Legislativo 70/2003 sobre comercio electrónico. Al realizar un pedido, el Cliente declara haber leído y aceptado íntegramente estas condiciones.",
      },
      s2: {
        heading: "2. El Vendedor",
        body: "{{COMPANY}}, con sede legal en {{ADDRESS}} — N.º de IVA {{VAT}}. Contacto: {{EMAIL}}, {{PHONE}}.",
      },
      s3: {
        heading: "3. Productos",
        body: "Los productos MARÌ se elaboran de forma artesanal: por su naturaleza, pueden presentar ligeras variaciones de forma, color y peso respecto a las imágenes del sitio, que tienen un valor meramente ilustrativo (algunas están generadas con inteligencia artificial). Los productos pueden contener alérgenos (entre ellos frutos de cáscara, sésamo, gluten, huevos, leche); para información detallada sobre ingredientes y alérgenos de un producto específico, contáctanos antes de realizar la compra en caso de intolerancias o alergias. La disponibilidad de los productos está sujeta a comprobación en el momento del pedido.",
      },
      s4: {
        heading: "4. Precios",
        body: "Los precios indicados en el sitio están expresados en euros e incluyen el IVA. Los gastos de envío se indican por separado antes de confirmar el pedido y son de {{SHIPPING_COST}} € por pedido, gratuitos para pedidos superiores a {{FREE_SHIPPING}} €. Nos reservamos el derecho de modificar los precios en cualquier momento, sin que ello afecte al precio ya aplicado a un pedido ya confirmado.",
      },
      s5: {
        heading: "5. Métodos de pago",
        body: "El pago puede realizarse mediante tarjeta de crédito/débito, con la transacción gestionada de forma segura por el circuito Nexi, o mediante los demás métodos que puedan indicarse durante el proceso de compra. El cargo se efectúa al confirmar el pedido; ningún dato de la tarjeta de pago se almacena en nuestros sistemas.",
      },
      s6: {
        heading: "6. Envío y entrega",
        body: "Actualmente enviamos dentro del territorio italiano. Los plazos de entrega indicados al realizar el pedido son orientativos y comienzan a contar desde la confirmación del pedido; los posibles retrasos del transportista ajenos a nuestra voluntad no constituyen un incumplimiento. Al tratarse de productos alimenticios perecederos, el riesgo de pérdida o daño pasa al Cliente en el momento de la entrega del paquete, de conformidad con el art. 63 del Código de Consumo.",
      },
      s7: {
        heading: "7. Derecho de desistimiento",
        body: "El Código de Consumo reconoce generalmente al consumidor un derecho de desistimiento de 14 días para las compras en línea. Sin embargo, de conformidad con el art. 59, apartado 1, letra d) del Código de Consumo, dicho derecho queda excluido para los bienes alimenticios perecederos o que puedan deteriorarse o caducar rápidamente: los productos de horno MARÌ entran en esta categoría, por lo que el derecho de desistimiento no es aplicable a los pedidos realizados en el sitio. Esto no afecta a los derechos del Cliente en caso de producto defectuoso, dañado durante el envío o no conforme con lo solicitado — véase la sección «Garantía y reclamaciones» a continuación.",
      },
      s8: {
        heading: "8. Garantía y reclamaciones",
        body: "Si un producto llega dañado, defectuoso o no corresponde con el pedido, contáctanos dentro de las 48 horas siguientes a la entrega escribiendo a {{EMAIL}} o por WhatsApp, adjuntando cuando sea posible una foto del producto y del embalaje. Evaluaremos la sustitución del producto o el reembolso, conforme a la garantía legal de conformidad prevista por el Código de Consumo.",
      },
      s9: {
        heading: "9. Ley aplicable y fuero competente",
        body: "Las presentes condiciones se rigen por la legislación italiana. Para los clientes que tengan la condición de consumidores, es competente de forma exclusiva el fuero del lugar de residencia o domicilio del consumidor, de conformidad con el art. 33, apartado 2, letra u) del Código de Consumo.\n\nEn caso de controversia, el consumidor residente en la UE puede también acudir a la plataforma europea de resolución de litigios en línea (ODR), disponible en {{ODR_LINK}}.",
      },
      s10: {
        heading: "10. Modificaciones de las condiciones",
        body: "Nos reservamos el derecho de actualizar periódicamente estas condiciones. Cada pedido permanece regulado por la versión de las condiciones vigente en el momento en que se realizó.",
      },
      s11: {
        heading: "11. Contacto",
        body: "Para cualquier pregunta sobre pedidos, productos o sobre estas condiciones, escríbenos a {{EMAIL}}. Para el tratamiento de tus datos personales, consulta nuestra {{PRIVACY_LINK}} y nuestra {{COOKIE_LINK}}.",
      },
    },
  },

  checkout: {
    closeAria: "Cerrar",
    gift: {
      title: "Un pequeño regalo, solo para ti",
      subtitle: "Antes de proceder al pago, si quieres, cuéntanos algo sobre ti: prepararemos una sorpresa pensada especialmente para ti, para entregártela junto con tu pedido. Campo opcional.",
      nameLabel: "Nombre",
      surnameLabel: "Apellidos",
      ageLabel: "Edad",
      whereLabel: "Dónde vives",
      tellUsLabel: "Cuéntanos algo sobre ti",
      continueButton: "Continuar →",
      skipButton: "Saltar este paso",
    },
    shipping: {
      title: "¿Dónde entregamos tu pedido?",
      subtitle: "Necesitamos estos datos para organizar la entrega. Los recordaremos para tus próximos pedidos.",
      nameLabel: "Nombre",
      surnameLabel: "Apellidos",
      phoneLabel: "Teléfono",
      addressLabel: "Dirección (calle y número)",
      cityLabel: "Ciudad",
      provinceLabel: "Provincia",
      capLabel: "Código postal",
      capDisabledHint: "Selecciona primero la ciudad",
      deliveryInfoLabel: "Información adicional para la entrega (opcional)",
      deliveryInfoPlaceholder: "Ej. portero automático, piso, punto de referencia…",
      incompleteError: "Completa todos los campos (excepto la información adicional, opcional).",
      continueButton: "Continuar →",
    },
    comboboxLoading: "Cargando…",
    comboboxTypePlaceholder: "Empieza a escribir…",
    done: {
      title: "¡Gracias!",
      body: "Tu pedido ha sido enviado. Te responderemos lo antes posible — Tastalu.",
      closeButton: "Cerrar",
    },
    choose: {
      title: "¿Cómo quieres completar el pedido?",
      totalLabel: "Total:",
      totalTBD: "por confirmar",
      termsPrefix: "He leído y acepto los",
      termsLink: "Términos y Condiciones de Venta",
      termsAnd: "y la",
      privacyLink: "Política de Privacidad",
      whatsappButton: "Pide por WhatsApp",
      paypalButton: "Pagar con PayPal",
      cardButtonActive: "Pagar con tarjeta — pago seguro Nexi",
      cardButtonInactive: "Pagar con tarjeta — próximamente",
      cardTooltip: "El pago con tarjeta aún no está activo: usa WhatsApp o PayPal mientras tanto.",
      onlinePaymentNote: "El pago online requiere precios confirmados para todos los productos del carrito.",
      backButton: "← Elegir otro método",
    },
  },

  cart: {
    title: "Tu carrito",
    closeAria: "Cerrar carrito",
    emptyMessage: "Tu carrito está vacío. Explora nuestros productos y añade algo para probar.",
    removeAria: "Eliminar",
    decreaseAria: "Disminuir cantidad",
    increaseAria: "Aumentar cantidad",
    priceTBD: "Precio por definir",
    noteLabel: "Notas para el pedido (opcional)",
    notePlaceholder: "Ej. alergias, horario de recogida, peticiones especiales…",
    discountAppliedPrefix: "Código",
    discountAppliedSuffix: "aplicado",
    removeDiscount: "Quitar",
    discountPlaceholder: "Código de descuento",
    applyButton: "Aplicar",
    invalidCode: "Código no válido.",
    subtotalLabel: "Subtotal",
    itemSingular: "artículo",
    itemPlural: "artículos",
    tbd: "Por definir",
    discountLabel: "Descuento",
    shippingLabel: "Envío",
    freeShipping: "Gratis",
    totalLabel: "Total",
    unknownPriceNote: "Algunos productos todavía no tienen un precio publicado: confirmaremos el total (envío incluido) contigo por WhatsApp.",
    freeShippingRemainingPrefix: "Te faltan",
    freeShippingRemainingSuffix: "para el envío gratuito.",
    checkoutButton: "Ir al pago",
  },

  addToCart: {
    flavorLabel: "Sabor",
    sizeLabel: "Formato",
    addButton: "Añadir al carrito",
    addedButton: "Añadido",
  },

  askInfo: {
    linkLabel: "Pide información",
    howTitle: "¿Cómo quieres preguntar?",
    chatbotOption: "Escribe a nuestro asistente",
    whatsappOption: "Escribe por WhatsApp",
  },

  productDetail: {
    storyLabel: "La historia",
    processLabel: "El proceso",
    processPlaceholder: "Pronto te contaremos aquí, paso a paso, cómo nace este producto en nuestro obrador.",
    ingredientsLabel: "Los ingredientes",
    questionsLabel: "¿Tienes más preguntas sobre este producto?",
    nutritionLabel: "Valores nutricionales",
    nutritionSubtitle: "Valores medios por 100 g de producto — indicativos, a la espera de los datos reales de análisis.",
    nutritionFields: {
      energy: "Energía",
      fat: "Grasas",
      saturatedFat: "de las cuales saturadas",
      carbs: "Hidratos de carbono",
      sugars: "de los cuales azúcares",
      fiber: "Fibra",
      protein: "Proteínas",
      salt: "Sal",
    },
    conservationLabel: "Conservación",
  },

  chatbot: {
    openAria: "Abrir asistente MARÌ",
    closeAria: "Cerrar asistente MARÌ",
    closeButtonAria: "Cerrar",
    title: "Asistente MARÌ",
    inputPlaceholder: "Escribe una pregunta…",
    sendAria: "Enviar",

    welcomeText: "¡Hola! Soy el asistente de MARÌ 🍋 Pregúntame sobre productos, ingredientes, formatos, conservación, envíos o pedidos.",
    welcomeSuggestions: ["¿Qué productos tenéis?", "¿Cómo se conservan los bizcochos Regina?", "¿Cómo hago un pedido?"],

    emptyText: "¡Dime! Puedo ayudarte con productos, ingredientes, formatos, conservación, envíos y pedidos.",
    fallbackSuggestions: ["¿Qué productos tenéis?", "¿Cómo hago un pedido?", "¿Cuánto cuesta el envío?"],

    capabilitiesText: "Soy el asistente virtual de MARÌ: respondo usando la información real del sitio (productos, ingredientes, formatos, precios, conservación, envíos, descuentos y pedidos). No soy una persona — para todo lo demás te pongo en contacto con nosotros por WhatsApp.",
    openWhatsAppLabel: "Abrir WhatsApp",

    greetingText: "¡Hola! Soy el asistente de MARÌ 🍋 Puedo ayudarte con productos, ingredientes, formatos, conservación, envíos y pedidos. ¿Qué quieres saber?",
    greetingSuggestions: ["¿Qué productos tenéis?", "¿Qué ingredientes usáis?", "¿Cómo hago un pedido?"],

    thanksText: "¡De nada! Si tienes más preguntas aquí estoy. ¡Tastalu! 🍋",

    discoverProductLabelPrefix: "Descubre ",
    discoverIngredientsLabel: "Descubre nuestras materias primas",

    productListIntro: "Estos son nuestros productos:",
    productListOutro: "Pregúntame por uno en concreto para saber formatos, precio y conservación.",
    goToProductsLabel: "Ir a productos",

    ingredientListIntro: "Nuestras materias primas, casi todas sicilianas:",

    conservationText: "La conservación varía según el producto (algunos se conservan a temperatura ambiente, otros en la nevera). Dime el nombre del producto y te digo cómo conservarlo mejor.",
    conservationSuggestionPrefix: "¿Cómo se conserva ",
    conservationSuggestionSuffix: "?",

    sizeText: "Los formatos varían según el producto. Dime qué producto te interesa y te digo los formatos y sabores disponibles.",
    sizeSuggestionPrefix: "Formatos de ",

    discountTemplate: "Al suscribirte a la newsletter recibes al instante un código de descuento del 10% en tu primer pedido, para introducir en el carrito. Si ya lo tienes, el código es {{CODE}}.",
    subscribeNewsletterLabel: "Suscríbete a la newsletter",

    shippingTemplate: "Envío gratuito a partir de {{THRESHOLD}} de compra, de lo contrario {{COST}}. Puedes ver el total actualizado directamente en el carrito.",

    priceText: "Los precios aparecen en cada producto y en el carrito (también los encuentras sumados con el envío y el posible descuento). Dime un producto concreto si quieres saber su precio.",

    orderText: "Para pedir: elige los productos en la sección Productos, añádelos al carrito (icono arriba a la derecha) y luego pulsa en \"Ir al pago\". Puedes pagar con WhatsApp, PayPal o tarjeta (Nexi).",
    writeWhatsAppLabel: "Escríbenos por WhatsApp",

    hoursIntro: "Nuestro horario:",

    locationTemplate: "Nos encuentras en {{ADDRESS}}.",
    goToContactsLabel: "Ir a contacto",

    horecaText: "Elaboramos productos personalizados para bares, hoteles, restaurantes y negocios Horeca. Cuéntanos tu idea en el formulario dedicado.",
    goToHorecaLabel: "Ir a MARÌ para Horeca",

    humanText: "¡Claro! Escríbenos directamente por WhatsApp, te responderemos lo antes posible.",

    fallbackText: "No estoy segura de haberlo entendido bien. Puedo ayudarte con productos, ingredientes, formatos, conservación, envíos o pedidos. O escríbenos directamente por WhatsApp.",

    describeProduct: {
      ingredientPrefix: "Materia prima protagonista: ",
      sizesPrefix: "Formatos: ",
      flavorsPrefix: "Sabores disponibles: ",
      pricePrefix: "Precio orientativo: ",
      priceUnknown: "Precio a confirmar por WhatsApp.",
      conservationPrefix: "Conservación: ",
    },

    describeIngredient: {
      foundInPrefix: "La encuentras en: ",
      featuredInPrefix: "Es protagonista en: ",
    },
  },
};

export default es;
