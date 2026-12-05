import type { Dictionary } from "./it";

const fr: Dictionary = {
  nav: {
    links: [
      { href: "/#storia", label: "Histoire" },
      { href: "/#prodotti", label: "Produits" },
      { href: "/#materie-prime", label: "Ingrédients" },
      { href: "/#solo-sicilia", label: "Solo Sicilia" },
      { href: "/#horeca", label: "Horeca" },
      { href: "/#contatti", label: "Contact" },
    ],
    cta: "Tastalu — Commander",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    openCart: "Ouvrir le panier",
  },

  languagePicker: {
    eyebrow: "Bienvenue chez MARÌ",
    title: "Choisissez votre langue",
    subtitle: "Vous pourrez la changer à tout moment.",
  },

  cookieBanner: {
    title: "Votre vie privée, avant tout",
    descriptionPre: "Nous n'utilisons que des cookies techniques nécessaires au fonctionnement du site (ex. le panier). Avec votre consentement, nous pourrions à l'avenir utiliser aussi des cookies statistiques et marketing pour améliorer l'expérience. Vous pouvez lire les détails dans notre",
    descriptionLink: "Politique de cookies",
    necessaryLabel: "Nécessaires",
    necessaryNote: "(toujours actifs)",
    statisticsLabel: "Statistiques",
    marketingLabel: "Marketing",
    acceptAll: "Tout accepter",
    rejectAll: "Refuser",
    customize: "Personnaliser",
    savePreferences: "Enregistrer les préférences",
  },

  common: {
    aiDisclosureImages: "Images générées par intelligence artificielle, à titre illustratif.",
    aiDisclosureProducts: "Images des produits générées par intelligence artificielle, à titre illustratif.",
  },

  hero: {
    kicker: "Campobello di Licata · Sicile",
    claim: "Tastalu.",
    tagline: "Produits artisanaux. Ingrédients siciliens. Solo Sicilia.",
    ctaWhatsApp: "Commander sur WhatsApp",
    ctaDiscover: "Découvrir MARÌ",
    scrollAria: "Faites défiler pour en découvrir plus",
  },

  tastalu: {
    eyebrow: "Notre signature",
    title: "Tastalu",
    p1: "En Sicile, un seul mot suffit.",
    p2: "« Tastalu » signifie « goûte-le », « essaie-le ». C'est ce mot simple que l'on emploie quand on veut partager quelque chose de bon avec quelqu'un.",
    p3: "Pour MARÌ, c'est devenu une invitation à quelque chose de plus grand : découvrir un produit à travers la terre qui le voit naître, les ingrédients avec lesquels il est fait, et les personnes qui continuent à les travailler.",
    p4: "Tastalu. Goûtez la Sicile.",
    marquee: ["TASTALU", "SICILE", "INGRÉDIENTS", "TRADITION"],
  },

  story: {
    eyebrow: "Notre histoire",
    title: "Certains noms n'ont pas besoin d'être expliqués.",
    paragraphs: [
      "**MARÌ** en fait partie.",
      "C'est un nom qui nous accompagne depuis toujours. Un appel simple, familier, prononcé tant de fois qu'il a fini par faire partie de nos souvenirs : *« Marì… »*",
      "Un mot du quotidien, de ceux qui, avec le temps, finissent par porter bien plus que ce qu'ils disent.",
      "Et souvent, juste après, venait une invitation. Quand il y avait quelque chose de bon, tout juste préparé, ou simplement quelque chose qui valait la peine d'être partagé, il venait naturellement de dire : *« Marì, tastalu. »* Goûte-le. Essaie-le.",
      "MARÌ est né de là. D'un souvenir, mais surtout d'une certaine façon de concevoir la nourriture : **faire quelque chose de bon et avoir aussitôt envie de le faire goûter.**",
      "C'est le même esprit qui, depuis plus de quinze ans, accompagne notre travail à **Campobello di Licata**, où nous avons débuté comme bar, pâtisserie et glacier.",
      "Aujourd'hui, cette histoire prend une nouvelle forme. MARÌ naît pour poursuivre ce que nous avons toujours fait, mais avec un choix encore plus précis : **partir de notre terre.**",
      "Des amandes, de la ricotta, des agrumes, des fruits, des recettes et des matières premières que la Sicile nous offre. Les mettre en valeur, les transformer et les raconter à travers ce que nous savons faire.",
      "Avec l'ambition de partir de Campobello di Licata et de porter, un jour, ces saveurs encore plus loin.",
      "**Solo Sicilia** est le choix. **TASTALU** est l'invitation.",
      "Parce que, au fond, tout a commencé ainsi.",
    ],
    quote: "« Marì, tastalu. »",
    quoteGloss: "Goûte-le. Essaie-le.",
    quoteFooter: "Une histoire de famille, devenue une invitation à goûter la Sicile.",
  },

  soloSicilia: {
    eyebrow: "Notre philosophie",
    title: "Solo Sicilia.",
    p1: "Avant de chercher ailleurs, nous regardons ici.",
    p2: "MARÌ naît de la volonté de mettre en valeur ce que notre terre sait produire. Ingrédients, recettes, producteurs et traditions siciliennes sont le point de départ de nos produits.",
    p3: "Dans la mesure du possible, nous choisissons des matières premières locales et des filières proches, avec l'objectif de construire, au fil du temps, des produits toujours plus liés à notre terre.",
  },

  materiePrime: {
    eyebrow: "Les ingrédients",
    title: "Tout part d'ici.",
    description: "Avant de chercher loin, nous regardons autour de nous.",
    usedInPrefix: "Vous le retrouvez dans",
    ingredients: {
      miele: {
        name: "Miel",
        origin: "Campobello di Licata · AG",
        story: "Miel local au goût plein et aromatique, avec de délicates notes florales et une douceur qui change selon les floraisons.",
        usedIn: "Douceurs traditionnelles",
      },
      mandorle: {
        name: "Amandes",
        origin: "Campobello di Licata · AG",
        story: "Des amandes au goût intense et à la texture croquante. Un ingrédient simple, cultivé depuis toujours dans les campagnes qui nous entourent.",
        usedIn: "Pâtes d'amande, Frutta martorana",
      },
      pistacchio: {
        name: "Pistache",
        origin: "Raffadali · AG",
        story: "Une pistache au goût profond et persistant, avec des notes naturellement torréfiées et un profil aromatique qui n'a besoin d'aucune correction.",
        usedIn: "Productions actuelles et futures",
      },
      arance: {
        name: "Oranges",
        origin: "Ribera · AG",
        story: "Douces, juteuses et intensément parfumées. Des oranges qui apportent à nos recettes toute la fraîcheur des orangeraies de Ribera.",
        usedIn: "Tartes artisanales",
      },
      limoni: {
        name: "Citrons",
        origin: "Siracusa · SR",
        story: "Une peau riche en huiles essentielles, un parfum intense et une fraîcheur nette. Peu d'ingrédients se reconnaissent aussi facilement.",
        usedIn: "Tartes artisanales",
      },
      farina: {
        name: "Farine",
        origin: "Province d'Agrigente",
        story: "Farine issue de blé cultivé sur le territoire, choisie pour donner à nos préparations structure, parfum et une saveur authentique.",
        usedIn: "Biscotti Regina, Zuccotti, Buccellati",
      },
      zucchine: {
        name: "Courgettes",
        origin: "Production locale",
        story: "Cultivées près de chez nous et récoltées selon la saison. Une matière première simple, liée aux recettes qui appartiennent à notre tradition.",
        usedIn: null as string | null,
      },
      fichi: {
        name: "Figues",
        origin: "Catania · CT",
        story: "Des figues à la pulpe tendre, charnue et naturellement sucrée. Un goût plein qui atteint son apogée quand le fruit est parfaitement mûr.",
        usedIn: "Buccellati",
      },
    },
  },

  territorio: {
    eyebrow: "Le territoire",
    title: "Nous naissons ici.",
    paragraph: "Depuis un petit village de l'arrière-pays d'Agrigente, loin des circuits touristiques, nous racontons une Sicile agricole et productive : campagnes, terre, personnes et savoir-faire qui perpétuent une tradition vieille de quinze ans.",
    trail: [
      { label: "Campobello di Licata", detail: "Là où tout naît" },
      { label: "Agrigente", detail: "Notre province" },
      { label: "Sicile", detail: "Notre matière première" },
    ],
  },

  horeca: {
    eyebrow: "MARÌ pour l'Horeca",
    title: "Votre produit. Fait par nous.",
    p1Strong: "des douceurs, biscuits et spécialités artisanales personnalisés",
    p1Rest: "pour les bars, hôtels, restaurants, cafés et commerces qui veulent proposer quelque chose qui leur est propre.",
    p2: "Nous partons des besoins de votre établissement pour créer un produit sur mesure : de la recette au format, jusqu'à la présentation et au packaging.",
    p3Pre: "Nous pouvons personnaliser des produits déjà présents dans l'univers MARÌ, ou développer des",
    p3Strong: "références dédiées",
    p3Rest: ", pensées exclusivement pour votre activité.",
    p4: "Des biscuits pour accompagner le café, de la petite pâtisserie, des produits pour le petit-déjeuner, des portions individuelles, des tartes, des spécialités siciliennes, ou une recette créée ensemble.",
    p5Pre: "Toujours avec la même philosophie :",
    p5Strong: "une fabrication artisanale et une attention particulière aux ingrédients siciliens.",
    p6: "Vous avez un produit en tête ? Parlons-en.",
    formName: "Nom et prénom",
    formLocation: "Localité",
    formType: "Type d'activité",
    formTypePlaceholder: "Bar, hôtel, restaurant, café…",
    formMessage: "Message",
    submitIdle: "Demander une proposition →",
    submitSending: "Envoi en cours…",
    thanksTitle: "Merci !",
    thanksBody: "Nous avons bien reçu votre demande. Nous vous répondrons dès que possible pour parler de votre projet.",
    errorPre: "Une erreur s'est produite. Réessayez, ou écrivez-nous directement à",
  },

  newsletter: {
    label: "Newsletter",
    title: "10 % sur votre première commande.",
    subtitleInline: "Inscrivez-vous et recevez aussitôt par email le code de réduction pour votre première commande MARÌ.",
    subtitlePopup: "Inscrivez-vous à la newsletter et recevez aussitôt par email le code de réduction pour votre première commande MARÌ.",
    disclaimerInline: "En vous inscrivant, vous acceptez de recevoir des communications de MARÌ. Pas de spam, vous pouvez vous désinscrire quand vous voulez.",
    disclaimerPopup: "Pas de spam, vous pouvez vous désinscrire quand vous voulez.",
    emailPlaceholder: "Votre email",
    submitIdle: "Je m'inscris",
    submitSending: "Envoi…",
    thanks: "Merci ! Vérifiez votre email — votre code de réduction arrive. 🍋",
    error: "Une erreur s'est produite. Réessayez plus tard.",
    autoresponseTemplate: "Bonjour !\n\nMerci de vous être inscrit(e) à la newsletter MARÌ.\n\nVoici votre code de réduction de 10 % pour votre première commande :\n\n{{CODE}}\n\nMentionnez-le en nous écrivant sur WhatsApp pour commander et nous l'appliquerons aussitôt.\n\nTastalu 🍋\nMARÌ — Solo Sicilia",
  },

  contact: {
    eyebrow: "Contact",
    addressLabel: "Adresse",
    phoneLabel: "Téléphone / WhatsApp",
    emailInfoLabel: "Email — infos et demandes",
    emailInfoNote: "Questions générales, partenariats Horeca, newsletter.",
    emailSupportLabel: "Email — service client",
    emailSupportNote: "Pour les personnes ayant déjà passé une commande.",
    hoursLabel: "Horaires d'ouverture",
    orderWhatsApp: "Commander sur WhatsApp →",
    openingHours: [
      { day: "Lundi – Jeudi", hours: "07:00 – 21:30" },
      { day: "Vendredi – Samedi", hours: "07:00 – 23:00" },
      { day: "Dimanche", hours: "08:00 – 21:30" },
    ],
  },

  footer: {
    rights: "Tous droits réservés",
    whatsApp: "WhatsApp",
    instagram: "Instagram",
    contacts: "Contact",
    privacy: "Confidentialité",
    cookie: "Cookies",
    terms: "Conditions générales",
  },

  products: {
    eyebrow: "Solo Sicilia",
    title: "Nos produits",
    description: "Chaque produit naît d'un ingrédient vedette et d'un savoir-faire artisanal, quotidien, sans raccourcis.",
    worldImageCaption: "L'univers MARÌ, d'un seul regard.",
    comingSoonLabel: "Bientôt disponible",
    discoverPrefix: "Découvrir",
    ingredientPrefix: "Ingrédient vedette :",
    groupLabels: {
      "Dolci tipici": "Douceurs typiques",
      "Biscotti siciliani": "Biscuits siciliens",
      "Specialità Marì": "Spécialités MARÌ",
    },
    items: {
      "biscotti-regina": {
        name: "Biscotti Regina",
        description: "Biscuits sablés enrobés de sésame, torréfié jusqu'à devenir parfumé. Une rencontre entre le croustillant de la pâte et le goût intense de la giuggiulena.",
        ingredient: "Sésame et blé siciliens",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Petites douceurs sablées fourrées aux amandes, à la courge confite et à la cannelle. Une coque simple qui, une fois brisée, révèle tous ses parfums.",
        ingredient: "Ancienne recette sicilienne",
      },
      buccellati: {
        name: "Buccellati",
        description: "Pâte sablée fourrée de figues sèches, d'amandes, d'agrumes et d'épices. Une douceur née du garde-manger sicilien, devenue un symbole des fêtes.",
        ingredient: "Figues et fruits secs",
      },
      "paste-di-mandorla": {
        name: "Pâtes d'amande",
        description: "Des amandes finement travaillées avec du sucre pour obtenir une pâte moelleuse et parfumée. C'est d'ici que naissent certaines des douceurs les plus emblématiques de la pâtisserie sicilienne.",
        ingredient: "Amande sicilienne",
      },
      "ciambelle-siciliane": {
        name: "Beignets siciliens",
        description: "Des anneaux de pâte sucrée, dorés et parfumés, nés d'anciennes recettes des maisons siciliennes. Simples à regarder, difficiles à oublier.",
        ingredient: "Recette traditionnelle",
      },
      "crostate-artigianali": {
        name: "Tartes artisanales",
        description: "Une pâte sablée friable qui enferme des confitures siciliennes, préparées avec les fruits et les agrumes de notre terre. Un classique qui change de saveur à chaque saison.",
        ingredient: "Fruits siciliens",
      },
      "sbriciolata-ricotta": {
        name: "Sbriciolata à la ricotta",
        description: "Pâte sablée friable, de nombreuses miettes dorées et un cœur fondant au centre. On la casse, on la partage, et on s'arrête rarement à la première part.",
        ingredient: "Ricotta sicilienne",
      },
      "frutta-martorana": {
        name: "Frutta martorana",
        description: "De petits fruits façonnés à la main dans de la pâte d'amande et peints un par un. Ils semblent tout juste cueillis, mais cachent un cœur entièrement sicilien.",
        ingredient: "Amande sicilienne",
      },
      croccante: {
        name: "Croccante",
        description: "Amandes torréfiées ou pistache, enrobées de caramel et travaillées jusqu'à devenir fines et croquantes. Peu d'ingrédients, une bouchée franche — avec la pistache, le goût intense arrive tout de suite, sans détour.",
        ingredient: "Amande ou pistache sicilienne",
      },
    },
  },
};

export default fr;
