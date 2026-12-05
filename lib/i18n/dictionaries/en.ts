import type { Dictionary } from "./it";

const en: Dictionary = {
  nav: {
    links: [
      { href: "/#storia", label: "Story" },
      { href: "/#prodotti", label: "Products" },
      { href: "/#materie-prime", label: "Ingredients" },
      { href: "/#solo-sicilia", label: "Only Sicily" },
      { href: "/#horeca", label: "Horeca" },
      { href: "/#contatti", label: "Contact" },
    ],
    cta: "Tastalu — Order",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    openCart: "Open cart",
  },

  languagePicker: {
    eyebrow: "Welcome to MARÌ",
    title: "Choose your language",
    subtitle: "You can change it at any time.",
  },

  cookieBanner: {
    title: "Your privacy, first of all",
    descriptionPre: "We only use technical cookies necessary for the site to work (e.g. the cart). With your consent, we may in future also use statistical and marketing cookies to improve your experience. You can read the details in our",
    descriptionLink: "Cookie Policy",
    necessaryLabel: "Necessary",
    necessaryNote: "(always active)",
    statisticsLabel: "Statistics",
    marketingLabel: "Marketing",
    acceptAll: "Accept all",
    rejectAll: "Reject",
    customize: "Customise",
    savePreferences: "Save preferences",
  },

  common: {
    aiDisclosureImages: "Images generated with artificial intelligence, for illustrative purposes.",
    aiDisclosureProducts: "Product images generated with artificial intelligence, for illustrative purposes.",
  },

  hero: {
    kicker: "Campobello di Licata · Sicily",
    claim: "Tastalu.",
    tagline: "Handcrafted products. Sicilian ingredients. Only Sicily.",
    ctaWhatsApp: "Order on WhatsApp",
    ctaDiscover: "Discover MARÌ",
    scrollAria: "Scroll to discover more",
  },

  tastalu: {
    eyebrow: "Our claim",
    title: "Tastalu",
    p1: "In Sicily, one word is enough.",
    p2: "“Tastalu” means “taste it”, “try it”. It's the simple word you use when you want to share something good with someone.",
    p3: "For MARÌ it has become an invitation to something bigger: discovering a product through the land it comes from, the ingredients it's made with, and the people who keep working them.",
    p4: "Tastalu. Taste Sicily.",
    marquee: ["TASTALU", "SICILY", "INGREDIENTS", "TRADITION"],
  },

  story: {
    eyebrow: "Our story",
    title: "Some names don't need explaining.",
    paragraphs: [
      "**MARÌ** is one of them.",
      "It's a name that has always been with us. A simple, familiar call, said so many times it became part of our memories: *“Marì…”*",
      "An everyday word, the kind that over time ends up holding much more than what it says.",
      "And often, right after, came an invitation. Whenever there was something good, something freshly made or simply something worth sharing, it came naturally to say: *“Marì, tastalu.”* Taste it. Try it.",
      "MARÌ was born from this. From a memory, but above all from a way of thinking about food: **making something good and immediately wanting to share it.**",
      "It's the same spirit that has guided our work for over fifteen years in **Campobello di Licata**, where we started out as a café, pastry shop and gelateria.",
      "Today that story takes a new shape. MARÌ was born to carry on what we've always done, but with an even clearer choice: **starting from our own land.**",
      "From almonds, ricotta, citrus fruit, fruit, recipes and the raw ingredients Sicily offers us. Bringing out their value, transforming them and telling their story through what we know how to do.",
      "With the ambition of starting in Campobello di Licata and, one day, carrying these flavours further afield.",
      "**Only Sicily** is the choice. **TASTALU** is the invitation.",
      "Because, after all, that's how it all began.",
    ],
    quote: "“Marì, tastalu.”",
    quoteGloss: "Taste it. Try it.",
    quoteFooter: "A family story that became an invitation to taste Sicily.",
  },

  soloSicilia: {
    eyebrow: "Our philosophy",
    title: "Only Sicily.",
    p1: "Before looking elsewhere, we look here.",
    p2: "MARÌ was born from the desire to showcase what our own land can produce. Sicilian ingredients, recipes, producers and traditions are the starting point of our products.",
    p3: "Whenever possible we choose local ingredients and nearby supply chains, aiming to build products that are, over time, ever more tied to our land.",
  },

  materiePrime: {
    eyebrow: "The ingredients",
    title: "Everything starts here.",
    description: "Before looking far away, we look around us.",
    usedInPrefix: "You'll find it in",
    ingredients: {
      miele: {
        name: "Honey",
        origin: "Campobello di Licata · AG",
        story: "Local honey with a full, aromatic flavour, delicate floral notes and a sweetness that changes with the blooms.",
        usedIn: "Traditional sweets",
      },
      mandorle: {
        name: "Almonds",
        origin: "Campobello di Licata · AG",
        story: "Intensely flavoured, crunchy almonds. A simple ingredient, grown in the countryside around us for generations.",
        usedIn: "Almond pastes, Marzipan fruit",
      },
      pistacchio: {
        name: "Pistachio",
        origin: "Raffadali · AG",
        story: "Deep, long-lasting pistachio flavour, with naturally toasted notes and an aromatic profile that needs no correcting.",
        usedIn: "Current and future products",
      },
      arance: {
        name: "Oranges",
        origin: "Ribera · AG",
        story: "Sweet, juicy and intensely fragrant. Oranges that bring all the freshness of Ribera's citrus groves into our recipes.",
        usedIn: "Artisan tarts",
      },
      limoni: {
        name: "Lemons",
        origin: "Siracusa · SR",
        story: "A peel rich in essential oils, an intense fragrance and a clean freshness. Few ingredients are this easy to recognise.",
        usedIn: "Artisan tarts",
      },
      farina: {
        name: "Flour",
        origin: "Province of Agrigento",
        story: "Flour from locally grown wheat, chosen to give our preparations structure, fragrance and an authentic flavour.",
        usedIn: "Biscotti Regina, Zuccotti, Buccellati",
      },
      zucchine: {
        name: "Courgettes",
        origin: "Local production",
        story: "Grown nearby and harvested in season. A simple ingredient, tied to recipes that belong to our tradition.",
        usedIn: null as string | null,
      },
      fichi: {
        name: "Figs",
        origin: "Catania · CT",
        story: "Figs with soft, fleshy, naturally sweet pulp. A full flavour that's at its best when the fruit is perfectly ripe.",
        usedIn: "Buccellati",
      },
    },
  },

  territorio: {
    eyebrow: "Our territory",
    title: "This is where we're from.",
    paragraph: "From a small inland town in the province of Agrigento, far from the tourist routes, we tell the story of an agricultural, productive Sicily: countryside, land, people and craftsmanship carrying on a fifteen-year-long tradition.",
    trail: [
      { label: "Campobello di Licata", detail: "Where it all begins" },
      { label: "Agrigento", detail: "Our province" },
      { label: "Sicily", detail: "Our raw material" },
    ],
  },

  horeca: {
    eyebrow: "MARÌ for Horeca",
    title: "Your product. Made by us.",
    p1Strong: "handmade cakes, biscuits and custom specialties",
    p1Rest: "for bars, hotels, restaurants, cafés and businesses that want to offer something of their own.",
    p2: "We start from your venue's needs to create a made-to-measure product: from the recipe to the format, down to presentation and packaging.",
    p3Pre: "We can customise products already in the MARÌ range, or develop",
    p3Strong: "dedicated references",
    p3Rest: ", designed exclusively for your business.",
    p4: "Biscuits to go with coffee, small pastries, breakfast products, single portions, tarts, Sicilian specialties, or a recipe created together.",
    p5Pre: "Always with the same philosophy:",
    p5Strong: "handcrafted production and particular attention to Sicilian ingredients.",
    p6: "Have a product in mind? Let's talk about it.",
    formName: "Full name",
    formLocation: "Location",
    formType: "Type of business",
    formTypePlaceholder: "Bar, hotel, restaurant, café…",
    formMessage: "Message",
    submitIdle: "Request a proposal →",
    submitSending: "Sending…",
    thanksTitle: "Thank you!",
    thanksBody: "We've received your request. We'll get back to you as soon as possible to talk about your project.",
    errorPre: "Something went wrong. Please try again, or write to us directly at",
  },

  newsletter: {
    label: "Newsletter",
    title: "10% off your first order.",
    subtitleInline: "Sign up and immediately receive by email the discount code for your first order from MARÌ.",
    subtitlePopup: "Sign up to the newsletter and immediately receive by email the discount code for your first order from MARÌ.",
    disclaimerInline: "By signing up you agree to receive communications from MARÌ. No spam, you can unsubscribe whenever you want.",
    disclaimerPopup: "No spam, you can unsubscribe whenever you want.",
    emailPlaceholder: "Your email",
    submitIdle: "Sign me up",
    submitSending: "Sending…",
    thanks: "Thank you! Check your email — your discount code is on its way. 🍋",
    error: "Something went wrong. Please try again later.",
    autoresponseTemplate: "Hi there!\n\nThanks for signing up to the MARÌ newsletter.\n\nHere is your 10% discount code for your first order:\n\n{{CODE}}\n\nMention it when you write to us on WhatsApp to order and we'll apply it right away.\n\nTastalu 🍋\nMARÌ — Solo Sicilia",
  },

  contact: {
    eyebrow: "Contact",
    addressLabel: "Address",
    phoneLabel: "Phone / WhatsApp",
    emailInfoLabel: "Email — info & enquiries",
    emailInfoNote: "General questions, Horeca partnerships, newsletter.",
    emailSupportLabel: "Email — customer care",
    emailSupportNote: "For anyone who has already placed an order.",
    hoursLabel: "Opening hours",
    orderWhatsApp: "Order on WhatsApp →",
    openingHours: [
      { day: "Monday – Thursday", hours: "07:00 – 21:30" },
      { day: "Friday – Saturday", hours: "07:00 – 23:00" },
      { day: "Sunday", hours: "08:00 – 21:30" },
    ],
  },

  footer: {
    rights: "All rights reserved",
    whatsApp: "WhatsApp",
    instagram: "Instagram",
    contacts: "Contact",
    privacy: "Privacy",
    cookie: "Cookies",
    terms: "Terms & conditions",
  },

  products: {
    eyebrow: "Only Sicily",
    title: "Our products",
    description: "Every product is built around one key ingredient and daily, no-shortcuts artisan craftsmanship.",
    worldImageCaption: "The world of MARÌ, in a single glance.",
    comingSoonLabel: "Coming soon",
    discoverPrefix: "Discover",
    ingredientPrefix: "Key ingredient:",
    groupLabels: {
      "Dolci tipici": "Traditional sweets",
      "Biscotti siciliani": "Sicilian biscuits",
      "Specialità Marì": "MARÌ specialties",
    },
    items: {
      "biscotti-regina": {
        name: "Biscotti Regina",
        description: "Shortbread biscuits coated in sesame seeds, toasted until fragrant. A meeting of crumbly pastry and the intense flavour of giuggiulena.",
        ingredient: "Sicilian sesame and wheat",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Small shortbread sweets filled with almonds, candied squash and cinnamon. A simple shell that, once broken, reveals all its aromas.",
        ingredient: "Ancient Sicilian recipe",
      },
      buccellati: {
        name: "Buccellati",
        description: "Shortbread filled with dried figs, almonds, citrus and spices. A sweet born from the Sicilian pantry that became a symbol of the holidays.",
        ingredient: "Figs and dried fruit",
      },
      "paste-di-mandorla": {
        name: "Almond pastes",
        description: "Almonds finely worked with sugar into a soft, fragrant paste. This is where some of Sicilian pastry's most iconic sweets come from.",
        ingredient: "Sicilian almond",
      },
      "ciambelle-siciliane": {
        name: "Sicilian doughnuts",
        description: "Golden, fragrant sweet-dough rings, born from ancient Sicilian household recipes. Simple to look at, hard to forget.",
        ingredient: "Traditional recipe",
      },
      "crostate-artigianali": {
        name: "Artisan tarts",
        description: "A crumbly shortcrust holding Sicilian jams, made with the fruit and citrus of our land. A classic that changes flavour with every season.",
        ingredient: "Sicilian fruit",
      },
      "sbriciolata-ricotta": {
        name: "Ricotta crumble cake",
        description: "Crumbly shortcrust, lots of golden crumbs and a soft filling at the centre. It breaks, it's shared, and you rarely stop at the first slice.",
        ingredient: "Sicilian ricotta",
      },
      "frutta-martorana": {
        name: "Marzipan fruit",
        description: "Small fruits hand-shaped from almond paste and painted one by one. They look freshly picked, but hide an entirely Sicilian heart.",
        ingredient: "Sicilian almond",
      },
      croccante: {
        name: "Croccante",
        description: "Toasted almonds or pistachios, wrapped in caramel and worked until thin and crunchy. Few ingredients, a decisive bite — with pistachio the intense flavour arrives right away, no detours.",
        ingredient: "Sicilian almond or pistachio",
      },
    },
  },
};

export default en;
