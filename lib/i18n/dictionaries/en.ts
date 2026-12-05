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
    comingSoon: ["Ice creams", "Granitas", "Brioche", "Seasonal products"],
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
        conservation: "In a cool, dry place, in an airtight container, away from heat and humidity.",
        story: "The star here isn't the biscuit: it's the seed. Sesame, called **giuggiulena** in Sicily, arrived from afar along the ancient Mediterranean trade routes and, once it entered the island's kitchens, found a place almost everywhere.\n\nIn Palermo it even ends up on a shortbread biscuit — not as decoration, but all around it. Each biscuit is rolled in sesame before going into the oven; the heat toasts it and releases that fragrance that reaches you before the first bite.\n\nIn Palermo they become *reginelle*, while in Sicilian dialect they're known as *viscotti ca gigiulena*: biscuits with sesame.\n\n*A small story, but a beautiful one. Because it tells something typically Sicilian: taking something that came from afar and making it so entirely one's own that you almost forget it once came from elsewhere.*",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Small shortbread sweets filled with almonds, candied squash and cinnamon. A simple shell that, once broken, reveals all its aromas.",
        ingredient: "Ancient Sicilian recipe",
        conservation: "In a cool, dry place, in an airtight container, away from heat and humidity.",
        story: "This story isn't about Florence, nor the Renaissance *zuccotto*: it's about **zuccata**. In Sicily, squash is slowly transformed — candied, left to rest, made soft, glossy and intensely sweet — and then meets what Sicilian pastry knows so well: almonds and cinnamon.\n\nThe filling is wrapped in shortcrust pastry, giving rise to one of those sweets that, at first glance, seem simple. But the name already tells you what's hidden inside: break it open and you find the candied squash, the almond, the scent of cinnamon.\n\nIt's not a sweet born to impress with appearances. It's the opposite.\n\n*It's one of those Sicilian sweets that forces you to break the surface to discover the story held inside.*",
      },
      buccellati: {
        name: "Buccellati",
        description: "Shortbread filled with dried figs, almonds, citrus and spices. A sweet born from the Sicilian pantry that became a symbol of the holidays.",
        ingredient: "Figs and dried fruit",
        conservation: "In a cool, dry place, in an airtight container; once opened, best consumed within a few days.",
        story: "Long before buccellato became a Sicilian Christmas sweet, there was the Roman **buccellatum**: a simple, dry bread, made to last. Legionaries carried it with them, sailors ate it — it had to be easy to transport and, above all, not spoil quickly. The name itself comes from *buccella*, meaning mouthful.\n\nThen that bread crosses the centuries and arrives in Sicily, where it changes completely: the dough becomes richer, enriched with flavours from the pantry — dried figs, almonds, walnuts, citrus peel, spices.\n\nWhat was born to accompany a journey becomes the sweet of the holidays: from travel bread to a sweet placed at the centre of the table.\n\n*Not a bad evolution at all.*",
      },
      "paste-di-mandorla": {
        name: "Almond pastes",
        description: "Almonds finely worked with sugar into a soft, fragrant paste. This is where some of Sicilian pastry's most iconic sweets come from.",
        ingredient: "Sicilian almond",
        conservation: "In a cool, dry place, in an airtight container at room temperature.",
        story: "Before becoming a biscuit, the almond took quite a journey. The techniques for working dried fruit and sugar arrived in Sicily partly through Arab culture; they then entered the convents, where nuns turned that knowledge into a true art.\n\nFinely ground almonds, sugar, water: nothing more. And yet an entire world is born from that dough. The paste is shaped, coloured, turned into fruits, little lambs, holiday sweets — it even becomes the coating of cassata.\n\nIn Palermo, the work of the nuns of **La Martorana** is so important that the convent's name ends up becoming the product's own name.\n\n*An almond, on its own, didn't yet tell any story: it was the human hand that taught it how many stories it could become.*",
      },
      "ciambelle-siciliane": {
        name: "Sicilian doughnuts",
        description: "Golden, fragrant sweet-dough rings, born from ancient Sicilian household recipes. Simple to look at, hard to forget.",
        ingredient: "Traditional recipe",
        conservation: "At room temperature in a closed container; best consumed within 2–3 days to enjoy its softness at its best.",
        story: "This is the story I'd keep closest to people, because these doughnuts don't belong to the grand tables of kings: they belong to homes. To the recipes passed from mother to daughter, from grandmother to granddaughter, often never written down.\n\nA simple doughnut, made with ingredients any family could have at home — which is exactly why every town could have its own. The ring shape, the smell fresh out of the oven, the dry texture that made it perfect for keeping.\n\nIt wasn't a sweet made for photographs. It was a sweet kept in the pantry, and perhaps someone would come home, open the container and take one without even asking.\n\n*Because some recipes don't become tradition when they end up in books: they become tradition when no one feels the need to ask who invented them.*",
      },
      "crostate-artigianali": {
        name: "Artisan tarts",
        description: "A crumbly shortcrust holding Sicilian jams, made with the fruit and citrus of our land. A classic that changes flavour with every season.",
        ingredient: "Sicilian fruit",
        conservation: "At room temperature in a closed container for 2–3 days; once cut, it's best kept refrigerated.",
        story: "In 1570, in Rome, the cook **Bartolomeo Scappi** published *Opera*, one of the most important recipe books of the Renaissance. Among its pages is an entire chapter dedicated to tarts — and here comes the surprise: those tarts weren't necessarily sweet. Scappi made them with mushrooms, fruit, cheeses, meat, spices, sugar; some were topped with strips of pastry, just like the ones we still recognise today.\n\nThe tart, then, wasn't born as the Sunday jam sweet: it was born much earlier, as an idea — a pastry enclosing something.\n\nThen the centuries do the rest. Fruit takes the place of meat, jams and creams arrive, the pastry becomes crumbly, and that old Renaissance idea reaches all the way to our tables today.\n\n*A tart changes its filling, but never changes its way of telling you what's inside.*",
      },
      "sbriciolata-ricotta": {
        name: "Ricotta crumble cake",
        description: "Crumbly shortcrust, lots of golden crumbs and a soft filling at the centre. It breaks, it's shared, and you rarely stop at the first slice.",
        ingredient: "Sicilian ricotta",
        conservation: "Refrigerated, due to the fresh ricotta; consume within 2–3 days of purchase.",
        story: "This story actually begins far from Sicily. In the countryside around Mantua, long before it reached elegant tables, there was a humble cake made with whatever was on hand: corn flour, fats and dried fruit. It was irregular, coarse, and above all it broke apart.\n\nThe recipe then reached the Gonzaga court, before the 1600s: the ingredients were refined, almonds, sugar and white flour came in. But the cake kept its character — it isn't cut into perfect slices, it's broken.\n\nThe name itself comes from **brìsa**, \"crumb\" in the Mantuan dialect.\n\n*It's curious to think that a preparation born in peasant kitchens reached the court of nobles without losing its most important trait: still crumbling in your hands.*",
      },
      "frutta-martorana": {
        name: "Marzipan fruit",
        description: "Small fruits hand-shaped from almond paste and painted one by one. They look freshly picked, but hide an entirely Sicilian heart.",
        ingredient: "Sicilian almond",
        conservation: "In a cool, dry place, in a closed container; it keeps well even for several weeks.",
        story: "There's a legend that sounds like it's straight out of a fairy tale. Palermo, a convent, late autumn: word arrives that a sovereign wants to see the wonderful garden of the nuns of **La Martorana**. But it's the wrong season — the trees are bare, the fruit long gone.\n\nAnd so the nuns do something unthinkable: they take almonds and sugar and start shaping the paste. Oranges, lemons, figs, pears — they colour them one by one and hang them on the trees. From a distance, the garden suddenly looks alive again. Only up close is the trick revealed: it wasn't fruit, it was almond paste.\n\nThe story is a legend, but the link to Palermo's monasteries and the tradition of almond paste is ancient and well documented.\n\n*And even today, La Martorana is linked to the Day of the Dead, when those little fruits return to fill Sicilian pastry shops.*",
      },
      croccante: {
        name: "Croccante",
        description: "Toasted almonds or pistachios, wrapped in caramel and worked until thin and crunchy. Few ingredients, a decisive bite — with pistachio the intense flavour arrives right away, no detours.",
        ingredient: "Sicilian almond or pistachio",
        conservation: "In a cool, dry place, in an airtight container, away from humidity.",
        story: "Before being a sweet, croccante was above all a clever way of preserving: dried fruit, honey or sugar, precious ingredients, nourishing and able to last. In Sicily this tradition also meets the legacy of Arab cooking — it's from that world that **cubaita**, the island's traditional croccante, is thought to descend, its name linked to the Arabic *qubbayt*.\n\nThen comes the fire. Sugar or honey turns to caramel, the dried fruit is folded in, everything is spread out quickly before it hardens — and what was soft just moments before becomes a crunchy sheet.\n\n*It's almost a small piece of magic from ancient cooking: heat, sugar and dried fruit, three simple things, transformed into something that withstands time.*",
      },
    },
  },

  legal: {
    backToHome: "← Back to homepage",
    cookiePolicyLabel: "Cookie Policy",
    privacyPolicyLabel: "Privacy Policy",
    termsLabel: "Terms and Conditions of Sale",
    privacyNoticeLabel: "privacy notice",
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Last updated: 14 September 2026",
      s1: {
        heading: "1. Data Controller",
        body: "The Data Controller for the personal data collected through this site is {{COMPANY}}, with registered office in {{ADDRESS}} — VAT number {{VAT}}. For any request regarding your personal data, you can write to {{EMAIL}}.",
      },
      s2: {
        heading: "2. What data we collect and why",
        intro: "We only collect the data you provide us directly by filling in a form on the site. We don't use profiling cookies or collect browsing data for statistical or advertising purposes (see our {{COOKIE_LINK}}).",
        items: [
          { term: "Orders", body: "first name, last name, phone number, shipping address and any notes, collected at the time of purchase to fulfil the order and arrange delivery. Legal basis: performance of a contract (Art. 6.1.b GDPR)." },
          { term: "Gift profile (optional)", body: "if you choose to personalise an order as a gift, your name, approximate age, city and a short story you leave us, used only to prepare the requested personalisation. Legal basis: consent, given by voluntarily filling in the form (Art. 6.1.a GDPR)." },
          { term: "Newsletter", body: "email address, collected to send you the welcome discount code and, if you wish, further promotional communications. Legal basis: consent (Art. 6.1.a GDPR); you can withdraw it at any time via the link in every email or by writing to us." },
          { term: "Horeca enquiries", body: "name, location, type of business and message, collected through the dedicated form to respond to business partnership requests. Legal basis: pre-contractual measures at your request (Art. 6.1.b GDPR)." },
        ],
      },
      s3: {
        heading: "3. Orders on WhatsApp",
        body: "If you complete your order using the \"Order on WhatsApp\" button, the order summary and the shipping details you entered are included in a message that opens in your WhatsApp app: you send it yourself, directly to our number, just as you would with any other contact. That message stays in the WhatsApp conversation between you and us, subject to WhatsApp's own privacy notice (WhatsApp Ireland Limited, Meta group).",
      },
      s4: {
        heading: "4. Who we share your data with",
        body: "This site is published as a static site, with no server or database of its own: we don't store your data on our own systems. The data you submit through the site's forms (newsletter, gift profile, Horeca enquiries) is delivered to our email inbox through an external form-forwarding service (formsubmit.co), which acts as a data processor limited to this transmission activity. If you pay with PayPal, the data needed for the transaction is processed directly by PayPal (Europe) S.à r.l. et Cie, S.C.A., according to its {{PAYPAL_LINK}}; we never see or store your card number or PayPal account details. We never sell or share your data with third parties for marketing purposes.\n\nSome of these providers (formsubmit.co, PayPal, WhatsApp/Meta) may process data outside the European Economic Area; in that case, the transfer takes place on the basis of the safeguards provided for in Articles 44 et seq. of the GDPR (e.g. standard contractual clauses adopted by the provider).",
      },
      s5: {
        heading: "5. How long we keep your data",
        body: "Shipping data (name, phone, address, notes) stays saved temporarily in your browser only for the duration of checkout and is automatically deleted as soon as the order is sent. Data transmitted by email through the site's forms is kept in our mailbox for as long as needed to fulfil the request or order and, for orders, for the period required by applicable tax and accounting obligations. Your newsletter subscription stays active until you withdraw your consent.",
      },
      s6: {
        heading: "6. Your rights",
        body: "As a data subject you can, at any time, request access to your personal data, its rectification or erasure, restriction of processing, object to processing, or request its portability, by writing to {{EMAIL}}. You also have the right to lodge a complaint with the Italian Data Protection Authority ({{GARANTE_LINK}}) if you believe the processing violates applicable law.",
      },
      s7: {
        heading: "7. Providing your data",
        body: "Providing the data requested at checkout is necessary to complete the order: without it, we can't ship the products. Providing data for the newsletter, gift profile and Horeca enquiries is instead optional: you can use the site and make purchases without providing it.",
      },
      s8: {
        heading: "8. Security",
        body: "The site is served exclusively via HTTPS. We never handle or store payment data (card number, CVV): this is processed directly by the payment circuits (PayPal, and Nexi in future) according to their security standards, including the PCI-DSS protocol.",
      },
      s9: {
        heading: "9. Changes to this notice",
        body: "We may periodically update this notice, for example in case of new services or providers. The date of the last update is shown at the top of the page.",
      },
      s10: {
        heading: "10. Contact",
        body: "For any question about this Privacy Policy or the processing of your data, write to us at {{EMAIL}}. For cookies and local browser storage, see our {{COOKIE_LINK}}.",
      },
    },
    cookie: {
      title: "Cookie Policy",
      lastUpdated: "Last updated: 3 September 2026",
      managePreferencesButton: "Manage cookie preferences",
      s1: {
        heading: "What cookies are",
        body: "Cookies are small text files that the sites you visit send to your device, where they are stored to be sent back to the same sites on your next visit. Here, the term \"cookie\" is also used more broadly to refer to other local storage technologies such as the browser's localStorage, which this site uses for some features.",
      },
      s2: {
        heading: "Technical cookies (always active)",
        intro: "This site exclusively uses local storage (localStorage) strictly necessary for its basic features to work, for which the law doesn't require the user's prior consent:",
        items: [
          { term: "Cart", body: "stores the products added to the cart, so you don't lose them moving from one page of the site to another." },
          { term: "Shipping data and order note", body: "during checkout, your name, phone, address and any note are temporarily saved on your device so you don't have to re-enter them if you go back. They are automatically deleted as soon as the order is sent (via WhatsApp or PayPal)." },
          { term: "Discount code", body: "remembers any discount code applied to the cart." },
          { term: "Newsletter popup preferences", body: "remembers whether you've already seen or closed the sign-up popup, so it isn't shown to you repeatedly." },
          { term: "Cookie choice", body: "stores the preferences expressed through the cookie banner (which categories you accepted), so they aren't requested on every visit." },
        ],
      },
      s3: {
        heading: "Statistical and marketing cookies",
        body: "At present this site doesn't install statistical cookies (e.g. traffic analysis) or marketing/profiling cookies, and doesn't use third-party pixels or scripts for advertising purposes. If we were to introduce any in future, we'll update this page and ask for your prior consent via the cookie banner, which you can always change using the \"Manage cookie preferences\" button above.",
      },
      s4: {
        heading: "Third-party cookies — PayPal",
        body: "If you choose to pay with PayPal, the payment form is provided directly by PayPal and embedded in the checkout page: PayPal may set its own technical and security cookies necessary to complete the payment, according to its {{PAYPAL_LINK}}. These cookies are only loaded when you select PayPal as a payment method, not during normal browsing of the site.",
      },
      s5: {
        heading: "Links and external services",
        body: "The site includes links to WhatsApp, Instagram and Facebook: these are simple links that open the respective services in a new tab, without embedding widgets or content from these platforms in the pages, so they don't set their own cookies unless you visit them directly. The case of PayPal, described above, is different, as is the submission of forms (newsletter, Horeca enquiries): given how the site works (without its own server), these forms are delivered through an external provider — details in our {{PRIVACY_LINK}}.",
      },
      s6: {
        heading: "How to manage your preferences",
        body: "You can change your choice at any time using the \"Manage cookie preferences\" button at the top of this page, or delete the browsing data saved by the site directly from your browser settings.",
      },
      s7: {
        heading: "Contact",
        body: "For any question about this Cookie Policy, you can write to us at {{EMAIL}}. For information on the processing of personal data, see our {{PRIVACY_LINK}}.",
      },
    },
    termini: {
      title: "Terms and Conditions of Sale",
      lastUpdated: "Last updated: 14 September 2026",
      s1: {
        heading: "1. Scope",
        body: "These General Terms and Conditions of Sale govern the purchase of products offered on the MARÌ website by consumer customers, pursuant to the Italian Consumer Code (Codice del Consumo, Legislative Decree 206/2005) and Legislative Decree 70/2003 on electronic commerce. By placing an order, the Customer declares to have read and fully accepted these terms.",
      },
      s2: {
        heading: "2. The Seller",
        body: "{{COMPANY}}, with registered office in {{ADDRESS}} — VAT number {{VAT}}. Contact: {{EMAIL}}, {{PHONE}}.",
      },
      s3: {
        heading: "3. Products",
        body: "MARÌ products are handmade: by their nature, they may show slight variations in shape, colour and weight compared to the images on the site, which are purely illustrative (some are generated with artificial intelligence). Products may contain allergens (including tree nuts, sesame, gluten, eggs, milk); for detailed information on the ingredients and allergens of a specific product, please contact us before purchasing if you have intolerances or allergies. Product availability is subject to confirmation at the time of order.",
      },
      s4: {
        heading: "4. Prices",
        body: "Prices shown on the site are in Euros and include VAT. Shipping costs are shown separately before the order is confirmed and are {{SHIPPING_COST}} € per order, free for orders over {{FREE_SHIPPING}} €. We reserve the right to change prices at any time, without affecting the price already applied to a confirmed order.",
      },
      s5: {
        heading: "5. Payment methods",
        body: "Payment can be made by credit/debit card, with the transaction securely handled by the Nexi circuit, or through any other methods indicated at checkout. The charge is made upon order confirmation; no payment card data is stored on our systems.",
      },
      s6: {
        heading: "6. Shipping and delivery",
        body: "We currently ship within Italy. Delivery times shown when ordering are indicative and run from order confirmation; any courier delays beyond our control don't constitute non-performance. As these are perishable food products, the risk of loss or damage passes to the Customer upon delivery of the parcel, in accordance with Art. 63 of the Italian Consumer Code.",
      },
      s7: {
        heading: "7. Right of withdrawal",
        body: "The Italian Consumer Code generally grants consumers a 14-day right of withdrawal for online purchases. However, pursuant to Art. 59, paragraph 1, letter d) of the Consumer Code, this right is excluded for perishable goods or goods liable to deteriorate or expire rapidly: MARÌ baked goods fall into this category, so the right of withdrawal doesn't apply to orders placed on the site. This doesn't affect the Customer's rights in the event of a defective, damaged-in-transit or non-conforming product — see the \"Warranty and complaints\" section below.",
      },
      s8: {
        heading: "8. Warranty and complaints",
        body: "If a product arrives damaged, defective or not matching the order, please contact us within 48 hours of delivery at {{EMAIL}} or on WhatsApp, attaching a photo of the product and packaging where possible. We will consider replacing the product or issuing a refund, in accordance with the legal conformity guarantee under the Italian Consumer Code.",
      },
      s9: {
        heading: "9. Governing law and jurisdiction",
        body: "These terms are governed by Italian law. For customers acting as consumers, the exclusively competent court is that of the consumer's place of residence or domicile, pursuant to Art. 33, paragraph 2, letter u) of the Italian Consumer Code.\n\nIn the event of a dispute, EU-resident consumers may also turn to the European Online Dispute Resolution (ODR) platform, available at {{ODR_LINK}}.",
      },
      s10: {
        heading: "10. Changes to these terms",
        body: "We reserve the right to periodically update these terms. Each order remains governed by the version of the terms in force at the time it was placed.",
      },
      s11: {
        heading: "11. Contact",
        body: "For any question about orders, products or these terms, write to us at {{EMAIL}}. For the processing of your personal data, see our {{PRIVACY_LINK}} and our {{COOKIE_LINK}}.",
      },
    },
  },

  checkout: {
    closeAria: "Close",
    gift: {
      title: "A little gift, just for you",
      subtitle: "Before proceeding to payment, if you'd like, tell us a bit about yourself: we'll prepare a surprise made just for you, delivered together with your order. Optional field.",
      nameLabel: "First name",
      surnameLabel: "Last name",
      ageLabel: "Age",
      whereLabel: "Where you live",
      tellUsLabel: "Tell us something about yourself",
      continueButton: "Continue →",
      skipButton: "Skip this step",
    },
    shipping: {
      title: "Where should we deliver your order?",
      subtitle: "We need these details to arrange delivery. We'll remember them for your next orders.",
      nameLabel: "First name",
      surnameLabel: "Last name",
      phoneLabel: "Phone",
      addressLabel: "Address (street and number)",
      cityLabel: "City",
      provinceLabel: "Province",
      capLabel: "Postcode",
      capDisabledHint: "Select the city first",
      deliveryInfoLabel: "Additional delivery info (optional)",
      deliveryInfoPlaceholder: "E.g. intercom, floor, landmark…",
      incompleteError: "Please fill in all fields (except the optional additional info).",
      continueButton: "Continue →",
    },
    comboboxLoading: "Loading…",
    comboboxTypePlaceholder: "Start typing…",
    done: {
      title: "Thank you!",
      body: "Your order has been sent. We'll get back to you as soon as possible — Tastalu.",
      closeButton: "Close",
    },
    choose: {
      title: "How would you like to complete your order?",
      totalLabel: "Total:",
      totalTBD: "to be confirmed",
      termsPrefix: "I have read and accept the",
      termsLink: "Terms and Conditions of Sale",
      termsAnd: "and the",
      privacyLink: "Privacy Policy",
      whatsappButton: "Order on WhatsApp",
      paypalButton: "Pay with PayPal",
      cardButtonActive: "Pay by card — secure Nexi payment",
      cardButtonInactive: "Pay by card — coming soon",
      cardTooltip: "Card payment isn't active yet: use WhatsApp or PayPal in the meantime.",
      onlinePaymentNote: "Online payment requires confirmed prices for all products in the cart.",
      backButton: "← Choose another method",
    },
  },

  cart: {
    title: "Your cart",
    closeAria: "Close cart",
    emptyMessage: "Your cart is empty. Explore our products and add something to taste.",
    removeAria: "Remove",
    decreaseAria: "Decrease quantity",
    increaseAria: "Increase quantity",
    priceTBD: "Price to be confirmed",
    noteLabel: "Order notes (optional)",
    notePlaceholder: "E.g. allergies, pickup time, special requests…",
    discountAppliedPrefix: "Code",
    discountAppliedSuffix: "applied",
    removeDiscount: "Remove",
    discountPlaceholder: "Discount code",
    applyButton: "Apply",
    invalidCode: "Invalid code.",
    subtotalLabel: "Subtotal",
    itemSingular: "item",
    itemPlural: "items",
    tbd: "To be confirmed",
    discountLabel: "Discount",
    shippingLabel: "Shipping",
    freeShipping: "Free",
    totalLabel: "Total",
    unknownPriceNote: "Some products don't have a published price yet: we'll confirm the total (shipping included) with you on WhatsApp.",
    freeShippingRemainingPrefix: "You need",
    freeShippingRemainingSuffix: "more for free shipping.",
    checkoutButton: "Go to checkout",
  },

  addToCart: {
    flavorLabel: "Flavour",
    sizeLabel: "Size",
    addButton: "Add to cart",
    addedButton: "Added",
  },

  askInfo: {
    linkLabel: "Ask for info",
    howTitle: "How would you like to ask?",
    chatbotOption: "Write to our assistant",
    whatsappOption: "Write on WhatsApp",
  },

  productDetail: {
    storyLabel: "The story",
    processLabel: "The process",
    processPlaceholder: "We'll soon tell you here, step by step, how this product comes to life in our workshop.",
    ingredientsLabel: "The ingredients",
    questionsLabel: "Have more questions about this product?",
    nutritionLabel: "Nutrition facts",
    nutritionSubtitle: "Average values per 100 g of product — indicative, pending real lab analysis data.",
    nutritionFields: {
      energy: "Energy",
      fat: "Fat",
      saturatedFat: "of which saturates",
      carbs: "Carbohydrates",
      sugars: "of which sugars",
      fiber: "Fibre",
      protein: "Protein",
      salt: "Salt",
    },
    conservationLabel: "Storage",
  },

  chatbot: {
    openAria: "Open MARÌ assistant",
    closeAria: "Close MARÌ assistant",
    closeButtonAria: "Close",
    title: "MARÌ Assistant",
    inputPlaceholder: "Write a question…",
    sendAria: "Send",

    welcomeText: "Hi! I'm the MARÌ assistant 🍋 Ask me about products, ingredients, sizes, storage, shipping or orders.",
    welcomeSuggestions: ["What products do you have?", "How are Regina biscuits stored?", "How do I order?"],

    emptyText: "Go ahead! I can help with products, ingredients, sizes, storage, shipping and orders.",
    fallbackSuggestions: ["What products do you have?", "How do I order?", "How much is shipping?"],

    capabilitiesText: "I'm the MARÌ virtual assistant: I reply using the real information on the site (products, ingredients, sizes, prices, storage, shipping, discounts and orders). I'm not a person — for anything else I'll put you in touch with us on WhatsApp.",
    openWhatsAppLabel: "Open WhatsApp",

    greetingText: "Hi! I'm the MARÌ assistant 🍋 I can help with products, ingredients, sizes, storage, shipping and orders. What would you like to know?",
    greetingSuggestions: ["What products do you have?", "What ingredients do you use?", "How do I order?"],

    thanksText: "You're welcome! If you have other questions I'm here. Tastalu! 🍋",

    discoverProductLabelPrefix: "Discover ",
    discoverIngredientsLabel: "Discover our ingredients",

    productListIntro: "Here are our products:",
    productListOutro: "Ask me about one in particular for sizes, price and storage.",
    goToProductsLabel: "Go to products",

    ingredientListIntro: "Our ingredients, almost all Sicilian:",

    conservationText: "Storage varies from product to product (some keep at room temperature, others in the fridge). Tell me the product name and I'll tell you the best way to store it!",
    conservationSuggestionPrefix: "How do you store ",
    conservationSuggestionSuffix: "?",

    sizeText: "Sizes vary from product to product. Tell me which product you're interested in and I'll tell you the available sizes and flavours.",
    sizeSuggestionPrefix: "Sizes of ",

    discountTemplate: "Sign up for the newsletter and you'll instantly get a 10% discount code on your first order, to enter in the cart. If you already have it, the code is {{CODE}}.",
    subscribeNewsletterLabel: "Sign up for the newsletter",

    shippingTemplate: "Free shipping over {{THRESHOLD}}, otherwise {{COST}}. You can see the updated total directly in the cart.",

    priceText: "Prices are shown on each product and in the cart (you'll also find them added up with shipping and any discount). Tell me a specific product if you want its price.",

    orderText: "To order: choose products in the Products section, add them to the cart (icon top right), then click \"Go to checkout\". You can pay via WhatsApp, PayPal or card (Nexi).",
    writeWhatsAppLabel: "Write to us on WhatsApp",

    hoursIntro: "Our opening hours:",

    locationTemplate: "You'll find us at {{ADDRESS}}.",
    goToContactsLabel: "Go to contacts",

    horecaText: "We make custom products for bars, hotels, restaurants and Horeca businesses. Tell us your idea in the dedicated form.",
    goToHorecaLabel: "Go to MARÌ for Horeca",

    humanText: "Sure! Write to us directly on WhatsApp, we'll reply as soon as possible.",

    fallbackText: "I'm not sure I understood! I can help with products, ingredients, sizes, storage, shipping or orders. Or write to us directly on WhatsApp.",

    describeProduct: {
      ingredientPrefix: "Star ingredient: ",
      sizesPrefix: "Sizes: ",
      flavorsPrefix: "Available flavours: ",
      pricePrefix: "Indicative price: ",
      priceUnknown: "Price to be confirmed on WhatsApp.",
      conservationPrefix: "Storage: ",
    },

    describeIngredient: {
      foundInPrefix: "You'll find it in: ",
      featuredInPrefix: "It's the star ingredient in: ",
    },
  },
};

export default en;
