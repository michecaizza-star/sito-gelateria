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
    comingSoon: ["Glaces", "Granités", "Brioches", "Produits de saison"],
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
        conservation: "Dans un endroit frais et sec, dans un contenant hermétique, à l'abri de la chaleur et de l'humidité.",
        story: "Le personnage principal, ce n'est pas le biscuit : c'est la graine. Le sésame, appelé en Sicile **giuggiulena**, est arrivé de loin par les anciennes routes méditerranéennes et, une fois entré dans la cuisine de l'île, il a trouvé sa place presque partout.\n\nÀ Palerme, il finit même sur un biscuit sablé — mais pas comme décoration : tout autour. Chaque biscuit est roulé dans le sésame avant d'entrer au four ; la chaleur le torréfie et libère ce parfum qui arrive avant même la première bouchée.\n\nÀ Palerme, on les appelle *reginelle*, tandis qu'en sicilien on les connaît sous le nom de *viscotti ca gigiulena* : des biscuits au sésame.\n\n*Une petite histoire, mais une bien belle. Parce qu'elle raconte quelque chose de typiquement sicilien : prendre quelque chose venu de loin et se l'approprier au point d'en oublier presque qu'il venait autrefois d'ailleurs.*",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Petites douceurs sablées fourrées aux amandes, à la courge confite et à la cannelle. Une coque simple qui, une fois brisée, révèle tous ses parfums.",
        ingredient: "Ancienne recette sicilienne",
        conservation: "Dans un endroit frais et sec, dans un contenant hermétique, à l'abri de la chaleur et de l'humidité.",
        story: "Ici, l'histoire ne parle ni de Florence ni du zuccotto de la Renaissance : elle parle de **zuccata**. En Sicile, la courge est transformée lentement — confite, laissée reposer, rendue moelleuse, brillante et intensément sucrée — avant de rencontrer ce que la pâtisserie sicilienne connaît bien : les amandes et la cannelle.\n\nLe fourrage est enfermé dans la pâte sablée, donnant naissance à l'une de ces douceurs qui, à première vue, semblent simples. Mais le nom raconte déjà ce qu'elles cachent : on les casse et l'on y trouve la courge confite, l'amande, le parfum de la cannelle.\n\nCe n'est pas une douceur née pour surprendre par son apparence. C'est tout le contraire.\n\n*C'est l'une de ces douceurs siciliennes qui vous obligent à briser la surface pour découvrir l'histoire qu'elle renferme.*",
      },
      buccellati: {
        name: "Buccellati",
        description: "Pâte sablée fourrée de figues sèches, d'amandes, d'agrumes et d'épices. Une douceur née du garde-manger sicilien, devenue un symbole des fêtes.",
        ingredient: "Figues et fruits secs",
        conservation: "Dans un endroit frais et sec, dans un contenant hermétique ; une fois le paquet ouvert, à consommer de préférence sous quelques jours.",
        story: "Bien avant que le buccellato ne devienne une douceur sicilienne de Noël, il y avait le **buccellatum** romain : un pain simple, sec, fait pour durer. Les légionnaires l'emportaient avec eux, les marins le mangeaient — il devait être facile à transporter et surtout ne pas s'abîmer rapidement. Le nom lui-même vient de *buccella*, la bouchée.\n\nPuis ce pain traverse les siècles et arrive en Sicile, où il change complètement de vie : la pâte s'enrichit et accueille les saveurs du garde-manger — figues sèches, amandes, noix, zestes d'agrumes, épices.\n\nCe qui était né pour accompagner un voyage devient la douceur des fêtes : du pain de voyage à la douceur qu'on place au centre de la table.\n\n*Ce n'est pas une mauvaise évolution.*",
      },
      "paste-di-mandorla": {
        name: "Pâtes d'amande",
        description: "Des amandes finement travaillées avec du sucre pour obtenir une pâte moelleuse et parfumée. C'est d'ici que naissent certaines des douceurs les plus emblématiques de la pâtisserie sicilienne.",
        ingredient: "Amande sicilienne",
        conservation: "Dans un endroit frais et sec, dans un contenant hermétique, à température ambiante.",
        story: "Avant de devenir un biscuit, l'amande a fait tout un voyage. Les techniques de travail des fruits secs et du sucre arrivent en Sicile aussi à travers la culture arabe ; elles entrent ensuite dans les couvents, où les religieuses transforment ce savoir en un véritable art.\n\nDes amandes finement moulues, du sucre, de l'eau : rien de plus. Et pourtant, de cette pâte naît tout un monde. La pâte est modelée, colorée, transformée en fruits, en petits agneaux, en douceurs de fête — elle devient même le glaçage de la cassata.\n\nÀ Palerme, le travail des religieuses de la **Martorana** est si important que le nom du couvent finit par devenir le nom même du produit.\n\n*Une amande, seule, ne racontait encore rien : c'est la main de l'homme qui lui a appris combien d'histoires elle pouvait devenir.*",
      },
      "ciambelle-siciliane": {
        name: "Beignets siciliens",
        description: "Des anneaux de pâte sucrée, dorés et parfumés, nés d'anciennes recettes des maisons siciliennes. Simples à regarder, difficiles à oublier.",
        ingredient: "Recette traditionnelle",
        conservation: "À température ambiante dans un contenant fermé ; à consommer de préférence sous 2 à 3 jours pour apprécier pleinement son moelleux.",
        story: "Voici l'histoire que je garderais la plus proche des gens, car ces beignets n'appartiennent pas aux grandes tables des rois : ils appartiennent aux maisons. Aux recettes qui passaient d'une mère à une fille, d'une grand-mère à une petite-fille, souvent sans jamais être écrites.\n\nUn beignet simple, préparé avec des ingrédients qu'une famille pouvait avoir chez elle — et c'est justement pour cela que chaque village pouvait avoir le sien. La forme en anneau, le parfum à peine sorti du four, la texture sèche qui le rendait parfait à conserver.\n\nCe n'était pas une douceur à photographier. C'était une douceur à garder dans le garde-manger, et peut-être que quelqu'un rentrait à la maison, ouvrait le contenant et en prenait un sans même demander.\n\n*Parce que certaines recettes ne deviennent pas une tradition quand elles finissent dans les livres : elles deviennent une tradition quand plus personne ne ressent le besoin de demander qui les a inventées.*",
      },
      "crostate-artigianali": {
        name: "Tartes artisanales",
        description: "Une pâte sablée friable qui enferme des confitures siciliennes, préparées avec les fruits et les agrumes de notre terre. Un classique qui change de saveur à chaque saison.",
        ingredient: "Fruits siciliens",
        conservation: "À température ambiante dans un contenant fermé pendant 2 à 3 jours ; une fois coupées, il est conseillé de les conserver au réfrigérateur.",
        story: "En 1570, à Rome, le cuisinier **Bartolomeo Scappi** publie *Opera*, l'un des recueils de recettes les plus importants de la Renaissance. Parmi ses pages se trouve tout un chapitre consacré aux tartes — et voici la surprise : ces tartes n'étaient pas nécessairement sucrées. Scappi les préparait avec des champignons, des fruits, des fromages, de la viande, des épices, du sucre ; certaines étaient recouvertes de bandes de pâte, tout comme celles que nous reconnaissons encore aujourd'hui.\n\nLa tarte, donc, n'est pas née comme la douceur à la confiture du dimanche : elle est née bien avant, comme une idée — une pâte qui enferme quelque chose.\n\nPuis les siècles font le reste. Le fruit prend la place de la viande, les confitures et les crèmes arrivent, la pâte devient friable, et cette vieille idée de la Renaissance parvient jusqu'à nos tables.\n\n*Une tarte change de garniture, mais ne change jamais sa façon de raconter ce qu'elle contient.*",
      },
      "sbriciolata-ricotta": {
        name: "Sbriciolata à la ricotta",
        description: "Pâte sablée friable, de nombreuses miettes dorées et un cœur fondant au centre. On la casse, on la partage, et on s'arrête rarement à la première part.",
        ingredient: "Ricotta sicilienne",
        conservation: "Au réfrigérateur, en raison de la présence de ricotta fraîche ; à consommer dans les 2 à 3 jours suivant l'achat.",
        story: "Cette histoire, en réalité, commence loin de la Sicile. Dans la campagne mantouane, bien avant d'arriver sur les tables élégantes, il existait un gâteau pauvre fait avec ce que l'on avait sous la main : farine de maïs, matières grasses et fruits secs. Il était irrégulier, grossier, et surtout il se cassait.\n\nPuis la recette arrive à la cour des Gonzague, avant le XVIIe siècle : les ingrédients se raffinent, les amandes, le sucre et la farine blanche font leur entrée. Mais le gâteau garde son caractère — on ne le découpe pas en parts parfaites, on le casse.\n\nLe nom lui-même vient de **brìsa**, « miette » en dialecte mantouan.\n\n*Il est curieux de penser qu'une préparation née dans les cuisines paysannes soit arrivée à la cour des nobles sans perdre sa caractéristique la plus importante : continuer à s'émietter entre les mains.*",
      },
      "frutta-martorana": {
        name: "Frutta martorana",
        description: "De petits fruits façonnés à la main dans de la pâte d'amande et peints un par un. Ils semblent tout juste cueillis, mais cachent un cœur entièrement sicilien.",
        ingredient: "Amande sicilienne",
        conservation: "Dans un endroit frais et sec, dans un contenant fermé ; elle se conserve bien, même pendant plusieurs semaines.",
        story: "Il existe une légende qui semble tout droit sortie d'un conte. Palerme, un couvent, la fin de l'automne : la nouvelle arrive qu'un souverain veut voir le merveilleux jardin des religieuses de la **Martorana**. Mais ce n'est pas la bonne saison — les arbres sont nus, les fruits ont disparu.\n\nAlors les religieuses font quelque chose d'impensable : elles prennent des amandes et du sucre et commencent à modeler la pâte. Oranges, citrons, figues, poires — elles les colorent une par une et les accrochent aux arbres. Vu de loin, le jardin semble soudain revenu à la vie. Ce n'est qu'en s'approchant qu'on découvre la supercherie : ce n'était pas des fruits, c'était de la pâte d'amande.\n\nL'histoire est une légende, mais le lien avec les monastères palermitains et la tradition de la pâte d'amande est ancien et bien documenté.\n\n*Et aujourd'hui encore, la Martorana est liée à la Fête des Morts, quand ces petits fruits reviennent remplir les pâtisseries siciliennes.*",
      },
      croccante: {
        name: "Croccante",
        description: "Amandes torréfiées ou pistache, enrobées de caramel et travaillées jusqu'à devenir fines et croquantes. Peu d'ingrédients, une bouchée franche — avec la pistache, le goût intense arrive tout de suite, sans détour.",
        ingredient: "Amande ou pistache sicilienne",
        conservation: "Dans un endroit frais et sec, dans un contenant hermétique, à l'abri de l'humidité.",
        story: "Avant d'être une douceur, le croccante était surtout une manière intelligente de conserver : fruits secs, miel ou sucre, des ingrédients précieux, nourrissants et capables de durer. En Sicile, cette tradition rencontre aussi l'héritage de la cuisine arabe — c'est de ce monde que l'on fait remonter la **cubaita**, le croccante traditionnel de l'île, dont le nom est lié à l'arabe *qubbayt*.\n\nPuis vient le feu. Le sucre ou le miel se transforme en caramel, les fruits secs y sont incorporés, le tout est étalé rapidement avant qu'il ne durcisse — et ce qui, quelques instants plus tôt, était mou devient une plaque croquante.\n\n*C'est presque une petite magie de la cuisine ancienne : chaleur, sucre et fruits secs, trois choses simples, transformées en quelque chose qui résiste au temps.*",
      },
    },
  },

  legal: {
    backToHome: "← Retour à l'accueil",
    cookiePolicyLabel: "Politique de cookies",
    privacyPolicyLabel: "Politique de confidentialité",
    termsLabel: "Conditions Générales de Vente",
    privacyNoticeLabel: "politique de confidentialité",
    privacy: {
      title: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 14 septembre 2026",
      s1: {
        heading: "1. Responsable du traitement",
        body: "Le Responsable du traitement des données personnelles collectées via ce site est {{COMPANY}}, dont le siège social est situé {{ADDRESS}} — n° de TVA {{VAT}}. Pour toute demande concernant vos données personnelles, vous pouvez écrire à {{EMAIL}}.",
      },
      s2: {
        heading: "2. Quelles données nous collectons et pourquoi",
        intro: "Nous ne collectons que les données que vous nous fournissez directement en remplissant un formulaire sur le site. Nous n'utilisons pas de cookies de profilage et ne collectons pas de données de navigation à des fins statistiques ou publicitaires (voir notre {{COOKIE_LINK}}).",
        items: [
          { term: "Commandes", body: "nom, prénom, téléphone, adresse de livraison et éventuelles notes, collectés au moment de l'achat pour traiter la commande et organiser la livraison. Base juridique : exécution d'un contrat (art. 6.1.b RGPD)." },
          { term: "Profil cadeau (facultatif)", body: "si vous choisissez de personnaliser une commande en tant que cadeau : prénom, âge approximatif, ville et un court récit que vous nous laissez, utilisés uniquement pour préparer la personnalisation demandée. Base juridique : consentement, donné en remplissant volontairement le formulaire (art. 6.1.a RGPD)." },
          { term: "Newsletter", body: "adresse email, collectée pour vous envoyer le code de réduction de bienvenue et, si vous le souhaitez, des communications promotionnelles ultérieures. Base juridique : consentement (art. 6.1.a RGPD) ; vous pouvez le retirer à tout moment via le lien présent dans chaque email ou en nous écrivant." },
          { term: "Demandes Horeca", body: "nom, localité, type d'activité et message, collectés via le formulaire dédié pour répondre aux demandes de partenariat commercial. Base juridique : mesures précontractuelles à votre demande (art. 6.1.b RGPD)." },
        ],
      },
      s3: {
        heading: "3. Commandes sur WhatsApp",
        body: "Si vous finalisez votre commande via le bouton « Commander sur WhatsApp », le récapitulatif de la commande et les informations de livraison que vous avez saisies sont inclus dans un message qui s'ouvre dans votre application WhatsApp : c'est vous qui l'envoyez directement à notre numéro, comme vous le feriez avec n'importe quel autre contact. Ce message reste dans la conversation WhatsApp entre vous et nous, soumise à la politique de confidentialité propre de WhatsApp (WhatsApp Ireland Limited, groupe Meta).",
      },
      s4: {
        heading: "4. À qui nous communiquons vos données",
        body: "Ce site est publié sous forme de site statique, sans serveur ni base de données propres : nous ne conservons pas vos données sur nos systèmes. Les données que vous envoyez via les formulaires du site (newsletter, profil cadeau, demandes Horeca) sont transmises à notre boîte email via un service externe de transfert de formulaires (formsubmit.co), qui agit comme sous-traitant limité à cette seule activité de transmission. Si vous payez avec PayPal, les données nécessaires à la transaction sont traitées directement par PayPal (Europe) S.à r.l. et Cie, S.C.A., selon sa {{PAYPAL_LINK}} ; nous ne voyons ni ne conservons jamais le numéro de votre carte ou les informations de votre compte PayPal. Nous ne vendons ni ne cédons jamais vos données à des tiers à des fins marketing.\n\nCertains de ces prestataires (formsubmit.co, PayPal, WhatsApp/Meta) peuvent traiter les données également en dehors de l'Espace économique européen ; dans ce cas, le transfert s'effectue sur la base des garanties prévues aux articles 44 et suivants du RGPD (par ex. clauses contractuelles types adoptées par le prestataire).",
      },
      s5: {
        heading: "5. Durée de conservation des données",
        body: "Les données de livraison (nom, téléphone, adresse, notes) restent enregistrées temporairement dans votre navigateur uniquement le temps du paiement et sont automatiquement supprimées dès l'envoi de la commande. Les données transmises par email via les formulaires du site sont conservées dans notre boîte de réception le temps nécessaire pour traiter la demande ou la commande et, pour les commandes, pendant la durée prévue par les obligations fiscales et comptables applicables. L'inscription à la newsletter reste active jusqu'à ce que vous retiriez votre consentement.",
      },
      s6: {
        heading: "6. Vos droits",
        body: "En tant que personne concernée, vous pouvez à tout moment demander l'accès à vos données personnelles, leur rectification ou leur suppression, la limitation du traitement, vous opposer au traitement ou en demander la portabilité, en écrivant à {{EMAIL}}. Vous avez également le droit d'introduire une réclamation auprès de l'autorité italienne de protection des données ({{GARANTE_LINK}}) si vous estimez que le traitement enfreint la réglementation applicable.",
      },
      s7: {
        heading: "7. Caractère obligatoire ou facultatif des données",
        body: "La fourniture des données demandées lors du paiement est nécessaire pour finaliser la commande : sans elles, nous ne pouvons pas expédier les produits. La fourniture de données pour la newsletter, le profil cadeau et les demandes Horeca est en revanche facultative : vous pouvez utiliser le site et effectuer des achats sans les fournir.",
      },
      s8: {
        heading: "8. Sécurité",
        body: "Le site est servi exclusivement via HTTPS. Nous ne gérons ni ne stockons jamais de données de paiement (numéro de carte, CVV) : celles-ci sont traitées directement par les circuits de paiement (PayPal, et Nexi à l'avenir) selon leurs normes de sécurité, dont le protocole PCI-DSS.",
      },
      s9: {
        heading: "9. Modifications de cette politique",
        body: "Nous pouvons mettre à jour périodiquement cette politique, par exemple en cas de nouveaux services ou prestataires. La date de la dernière mise à jour est indiquée en haut de la page.",
      },
      s10: {
        heading: "10. Contact",
        body: "Pour toute question sur cette Politique de confidentialité ou sur le traitement de vos données, écrivez-nous à {{EMAIL}}. Pour les cookies et le stockage local du navigateur, consultez notre {{COOKIE_LINK}}.",
      },
    },
    cookie: {
      title: "Politique de cookies",
      lastUpdated: "Dernière mise à jour : 3 septembre 2026",
      managePreferencesButton: "Gérer les préférences cookies",
      s1: {
        heading: "Que sont les cookies",
        body: "Les cookies sont de petits fichiers texte que les sites visités envoient à l'appareil de l'utilisateur, où ils sont stockés pour être retransmis à ces mêmes sites lors de la visite suivante. Ici, le terme « cookie » désigne aussi, plus largement, d'autres technologies de stockage local telles que le localStorage du navigateur, que ce site utilise pour certaines fonctionnalités.",
      },
      s2: {
        heading: "Cookies techniques (toujours actifs)",
        intro: "Ce site utilise exclusivement un stockage local (localStorage) strictement nécessaire au fonctionnement de ses fonctionnalités de base, pour lequel la réglementation ne requiert pas le consentement préalable de l'utilisateur :",
        items: [
          { term: "Panier", body: "mémorise les produits ajoutés au panier, afin de ne pas les perdre en passant d'une page à l'autre du site." },
          { term: "Données de livraison et note de commande", body: "pendant le paiement, votre nom, téléphone, adresse et une éventuelle note sont enregistrés temporairement sur votre appareil pour ne pas avoir à les ressaisir si vous revenez en arrière. Ils sont automatiquement supprimés dès l'envoi de la commande (sur WhatsApp ou PayPal)." },
          { term: "Code de réduction", body: "mémorise un éventuel code de réduction appliqué au panier." },
          { term: "Préférences du popup newsletter", body: "mémorise si vous avez déjà vu ou fermé le popup d'inscription, afin de ne pas vous le présenter de façon répétée." },
          { term: "Choix sur les cookies", body: "mémorise les préférences exprimées via la bannière cookies (quelles catégories vous avez acceptées), afin de ne pas les redemander à chaque visite." },
        ],
      },
      s3: {
        heading: "Cookies statistiques et marketing",
        body: "Actuellement, ce site n'installe pas de cookies statistiques (ex. analyse du trafic) ni marketing/de profilage, et n'utilise pas de pixels ou scripts tiers à des fins publicitaires. Si nous devions en introduire à l'avenir, nous mettrions à jour cette page et demanderions votre consentement préalable via la bannière cookies, que vous pourrez toujours modifier depuis le bouton « Gérer les préférences cookies » ci-dessus.",
      },
      s4: {
        heading: "Cookies tiers — PayPal",
        body: "Si vous choisissez de payer avec PayPal, le formulaire de paiement est fourni directement par PayPal et intégré dans la page de paiement : PayPal peut installer ses propres cookies techniques et de sécurité nécessaires pour finaliser le paiement, selon sa {{PAYPAL_LINK}}. Ces cookies ne sont chargés que lorsque vous sélectionnez PayPal comme méthode de paiement, et non pendant la navigation normale du site.",
      },
      s5: {
        heading: "Liens et services externes",
        body: "Le site comprend des liens vers WhatsApp, Instagram et Facebook : il s'agit de simples liens qui ouvrent les services respectifs dans un nouvel onglet, sans intégrer de widgets ou de contenus de ces plateformes dans les pages, qui n'installent donc pas leurs propres cookies tant que vous ne les visitez pas directement. Le cas de PayPal, décrit ci-dessus, est différent, de même que l'envoi des formulaires (newsletter, demandes Horeca) : étant donné le fonctionnement du site (sans serveur propre), ces formulaires sont transmis via un prestataire externe — détails dans notre {{PRIVACY_LINK}}.",
      },
      s6: {
        heading: "Comment gérer les préférences",
        body: "Vous pouvez modifier votre choix à tout moment via le bouton « Gérer les préférences cookies » en haut de cette page, ou supprimer les données de navigation enregistrées par le site directement depuis les paramètres de votre navigateur.",
      },
      s7: {
        heading: "Contact",
        body: "Pour toute question sur cette Politique de cookies, vous pouvez nous écrire à {{EMAIL}}. Pour des informations sur le traitement des données personnelles, consultez notre {{PRIVACY_LINK}}.",
      },
    },
    termini: {
      title: "Conditions Générales de Vente",
      lastUpdated: "Dernière mise à jour : 14 septembre 2026",
      s1: {
        heading: "1. Objet",
        body: "Les présentes Conditions Générales de Vente régissent l'achat des produits proposés sur le site MARÌ par des clients consommateurs, conformément au Code de la consommation italien (Codice del Consumo, décret législatif 206/2005) et au décret législatif 70/2003 sur le commerce électronique. En passant une commande, le Client déclare avoir lu et accepté intégralement ces conditions.",
      },
      s2: {
        heading: "2. Le Vendeur",
        body: "{{COMPANY}}, dont le siège social est situé à {{ADDRESS}} — n° de TVA {{VAT}}. Contact : {{EMAIL}}, {{PHONE}}.",
      },
      s3: {
        heading: "3. Produits",
        body: "Les produits MARÌ sont fabriqués de manière artisanale : de par leur nature, ils peuvent présenter de légères variations de forme, de couleur et de poids par rapport aux images du site, qui ont une valeur purement illustrative (certaines sont générées par intelligence artificielle). Les produits peuvent contenir des allergènes (notamment fruits à coque, sésame, gluten, œufs, lait) ; pour des informations détaillées sur les ingrédients et allergènes d'un produit spécifique, contactez-nous avant l'achat en cas d'intolérances ou d'allergies. La disponibilité des produits est soumise à vérification au moment de la commande.",
      },
      s4: {
        heading: "4. Prix",
        body: "Les prix indiqués sur le site sont exprimés en euros et s'entendent TVA comprise. Les frais de livraison sont indiqués séparément avant la confirmation de la commande et s'élèvent à {{SHIPPING_COST}} € par commande, gratuits pour les commandes supérieures à {{FREE_SHIPPING}} €. Nous nous réservons le droit de modifier les prix à tout moment, sans incidence sur le prix déjà appliqué à une commande déjà confirmée.",
      },
      s5: {
        heading: "5. Modalités de paiement",
        body: "Le paiement peut être effectué par carte de crédit/débit, la transaction étant gérée de manière sécurisée par le circuit Nexi, ou par les autres méthodes éventuellement indiquées lors du paiement. Le débit est effectué à la confirmation de la commande ; aucune donnée de carte de paiement n'est conservée sur nos systèmes.",
      },
      s6: {
        heading: "6. Expédition et livraison",
        body: "Nous livrons actuellement sur le territoire italien. Les délais de livraison indiqués lors de la commande sont indicatifs et courent à compter de la confirmation de la commande ; d'éventuels retards du transporteur indépendants de notre volonté ne constituent pas un manquement. S'agissant de produits alimentaires périssables, le risque de perte ou d'endommagement est transféré au Client au moment de la livraison du colis, conformément à l'art. 63 du Code de la consommation.",
      },
      s7: {
        heading: "7. Droit de rétractation",
        body: "Le Code de la consommation reconnaît généralement au consommateur un droit de rétractation de 14 jours pour les achats en ligne. Toutefois, conformément à l'art. 59, alinéa 1, lettre d) du Code de la consommation, ce droit est exclu pour les biens alimentaires périssables ou susceptibles de se détériorer ou de périmer rapidement : les produits de boulangerie MARÌ relèvent de cette catégorie, et le droit de rétractation ne s'applique donc pas aux commandes passées sur le site. Cela n'affecte pas les droits du Client en cas de produit défectueux, endommagé lors de l'expédition ou non conforme à la commande — voir la section « Garantie et réclamations » ci-dessous.",
      },
      s8: {
        heading: "8. Garantie et réclamations",
        body: "Si un produit arrive endommagé, défectueux ou non conforme à la commande, contactez-nous dans les 48 heures suivant la livraison à {{EMAIL}} ou sur WhatsApp, en joignant si possible une photo du produit et de son emballage. Nous évaluerons le remplacement du produit ou le remboursement, conformément à la garantie légale de conformité prévue par le Code de la consommation.",
      },
      s9: {
        heading: "9. Loi applicable et juridiction compétente",
        body: "Les présentes conditions sont régies par le droit italien. Pour les clients ayant la qualité de consommateurs, le tribunal exclusivement compétent est celui du lieu de résidence ou de domicile du consommateur, conformément à l'art. 33, alinéa 2, lettre u) du Code de la consommation.\n\nEn cas de litige, le consommateur résidant dans l'UE peut également saisir la plateforme européenne de règlement en ligne des litiges (ODR), disponible à l'adresse {{ODR_LINK}}.",
      },
      s10: {
        heading: "10. Modifications des conditions",
        body: "Nous nous réservons le droit de mettre à jour périodiquement ces conditions. Chaque commande reste régie par la version des conditions en vigueur au moment où elle a été passée.",
      },
      s11: {
        heading: "11. Contact",
        body: "Pour toute question sur les commandes, les produits ou ces conditions, écrivez-nous à {{EMAIL}}. Pour le traitement de vos données personnelles, consultez notre {{PRIVACY_LINK}} et notre {{COOKIE_LINK}}.",
      },
    },
  },

  checkout: {
    closeAria: "Fermer",
    gift: {
      title: "Un petit cadeau, rien que pour vous",
      subtitle: "Avant de procéder au paiement, si vous le souhaitez, parlez-nous un peu de vous : nous préparerons une surprise pensée spécialement pour vous, livrée avec votre commande. Champ facultatif.",
      nameLabel: "Prénom",
      surnameLabel: "Nom",
      ageLabel: "Âge",
      whereLabel: "Où vous habitez",
      tellUsLabel: "Parlez-nous un peu de vous",
      continueButton: "Continuer →",
      skipButton: "Passer cette étape",
    },
    shipping: {
      title: "Où devons-nous livrer votre commande ?",
      subtitle: "Nous avons besoin de ces informations pour organiser la livraison. Nous les garderons en mémoire pour vos prochaines commandes.",
      nameLabel: "Prénom",
      surnameLabel: "Nom",
      phoneLabel: "Téléphone",
      addressLabel: "Adresse (rue et numéro)",
      cityLabel: "Ville",
      provinceLabel: "Province",
      capLabel: "Code postal",
      capDisabledHint: "Sélectionnez d'abord la ville",
      deliveryInfoLabel: "Informations complémentaires pour la livraison (facultatif)",
      deliveryInfoPlaceholder: "Ex. interphone, étage, point de repère…",
      incompleteError: "Remplissez tous les champs (sauf les informations complémentaires, facultatives).",
      continueButton: "Continuer →",
    },
    comboboxLoading: "Chargement…",
    comboboxTypePlaceholder: "Commencez à écrire…",
    done: {
      title: "Merci !",
      body: "Votre commande a été envoyée. Nous vous répondrons dès que possible — Tastalu.",
      closeButton: "Fermer",
    },
    choose: {
      title: "Comment souhaitez-vous finaliser votre commande ?",
      totalLabel: "Total :",
      totalTBD: "à confirmer",
      termsPrefix: "J'ai lu et j'accepte les",
      termsLink: "Conditions Générales de Vente",
      termsAnd: "et la",
      privacyLink: "Politique de confidentialité",
      whatsappButton: "Commander sur WhatsApp",
      paypalButton: "Payer avec PayPal",
      cardButtonActive: "Payer par carte — paiement sécurisé Nexi",
      cardButtonInactive: "Payer par carte — bientôt disponible",
      cardTooltip: "Le paiement par carte n'est pas encore actif : utilisez WhatsApp ou PayPal en attendant.",
      onlinePaymentNote: "Le paiement en ligne nécessite des prix confirmés pour tous les produits du panier.",
      backButton: "← Choisir une autre méthode",
    },
  },

  cart: {
    title: "Votre panier",
    closeAria: "Fermer le panier",
    emptyMessage: "Votre panier est vide. Découvrez nos produits et ajoutez quelque chose à goûter.",
    removeAria: "Retirer",
    decreaseAria: "Diminuer la quantité",
    increaseAria: "Augmenter la quantité",
    priceTBD: "Prix à confirmer",
    noteLabel: "Notes sur la commande (facultatif)",
    notePlaceholder: "Ex. allergies, horaire de retrait, demandes particulières…",
    discountAppliedPrefix: "Code",
    discountAppliedSuffix: "appliqué",
    removeDiscount: "Retirer",
    discountPlaceholder: "Code de réduction",
    applyButton: "Appliquer",
    invalidCode: "Code invalide.",
    subtotalLabel: "Sous-total",
    itemSingular: "article",
    itemPlural: "articles",
    tbd: "À confirmer",
    discountLabel: "Réduction",
    shippingLabel: "Livraison",
    freeShipping: "Gratuite",
    totalLabel: "Total",
    unknownPriceNote: "Certains produits n'ont pas encore de prix publié : nous confirmerons le total (livraison incluse) avec vous sur WhatsApp.",
    freeShippingRemainingPrefix: "Il vous manque",
    freeShippingRemainingSuffix: "pour la livraison gratuite.",
    checkoutButton: "Passer au paiement",
  },

  addToCart: {
    flavorLabel: "Parfum",
    sizeLabel: "Format",
    addButton: "Ajouter au panier",
    addedButton: "Ajouté",
  },

  askInfo: {
    linkLabel: "Demander des infos",
    howTitle: "Comment voulez-vous demander ?",
    chatbotOption: "Écrire à notre assistant",
    whatsappOption: "Écrire sur WhatsApp",
  },

  productDetail: {
    storyLabel: "L'histoire",
    processLabel: "Le processus",
    processPlaceholder: "Nous vous raconterons bientôt ici, étape par étape, comment ce produit naît dans notre atelier.",
    ingredientsLabel: "Les ingrédients",
    questionsLabel: "Vous avez d'autres questions sur ce produit ?",
    nutritionLabel: "Valeurs nutritionnelles",
    nutritionSubtitle: "Valeurs moyennes pour 100 g de produit — indicatives, en attente des données réelles d'analyse.",
    nutritionFields: {
      energy: "Énergie",
      fat: "Matières grasses",
      saturatedFat: "dont acides gras saturés",
      carbs: "Glucides",
      sugars: "dont sucres",
      fiber: "Fibres",
      protein: "Protéines",
      salt: "Sel",
    },
    conservationLabel: "Conservation",
  },

  chatbot: {
    openAria: "Ouvrir l'assistant MARÌ",
    closeAria: "Fermer l'assistant MARÌ",
    closeButtonAria: "Fermer",
    title: "Assistant MARÌ",
    inputPlaceholder: "Écrivez une question…",
    sendAria: "Envoyer",

    welcomeText: "Bonjour ! Je suis l'assistant MARÌ 🍋 Posez-moi vos questions sur les produits, les ingrédients, les formats, la conservation, la livraison ou les commandes.",
    welcomeSuggestions: ["Quels produits proposez-vous ?", "Comment se conservent les biscuits Regina ?", "Comment passer commande ?"],

    emptyText: "Je vous écoute ! Je peux vous aider pour les produits, les ingrédients, les formats, la conservation, la livraison et les commandes.",
    fallbackSuggestions: ["Quels produits proposez-vous ?", "Comment passer commande ?", "Combien coûte la livraison ?"],

    capabilitiesText: "Je suis l'assistant virtuel de MARÌ : je réponds à partir des informations réelles du site (produits, ingrédients, formats, prix, conservation, livraison, réductions et commandes). Je ne suis pas une personne — pour tout le reste, je vous mets en contact avec nous sur WhatsApp.",
    openWhatsAppLabel: "Ouvrir WhatsApp",

    greetingText: "Bonjour ! Je suis l'assistant MARÌ 🍋 Je peux vous aider pour les produits, les ingrédients, les formats, la conservation, la livraison et les commandes. Que voulez-vous savoir ?",
    greetingSuggestions: ["Quels produits proposez-vous ?", "Quels ingrédients utilisez-vous ?", "Comment passer commande ?"],

    thanksText: "Avec plaisir ! Si vous avez d'autres questions, je suis là. Tastalu ! 🍋",

    discoverProductLabelPrefix: "Découvrir ",
    discoverIngredientsLabel: "Découvrir nos matières premières",

    productListIntro: "Voici nos produits :",
    productListOutro: "Demandez-moi un produit en particulier pour les formats, le prix et la conservation.",
    goToProductsLabel: "Voir les produits",

    ingredientListIntro: "Nos matières premières, presque toutes siciliennes :",

    conservationText: "La conservation varie selon le produit (certains se conservent à température ambiante, d'autres au réfrigérateur). Donnez-moi le nom du produit et je vous dis comment le conserver au mieux !",
    conservationSuggestionPrefix: "Comment se conserve ",
    conservationSuggestionSuffix: " ?",

    sizeText: "Les formats varient selon le produit. Dites-moi quel produit vous intéresse et je vous indique les formats et les parfums disponibles.",
    sizeSuggestionPrefix: "Formats de ",

    discountTemplate: "En vous inscrivant à la newsletter, vous recevez immédiatement un code de réduction de 10 % sur votre première commande, à saisir dans le panier. Si vous l'avez déjà, le code est {{CODE}}.",
    subscribeNewsletterLabel: "S'inscrire à la newsletter",

    shippingTemplate: "Livraison gratuite au-delà de {{THRESHOLD}} d'achat, sinon {{COST}}. Vous pouvez voir le total mis à jour directement dans le panier.",

    priceText: "Les prix sont indiqués sur chaque produit et dans le panier (vous les retrouvez aussi additionnés avec la livraison et une éventuelle réduction). Indiquez-moi un produit précis si vous voulez son prix.",

    orderText: "Pour commander : choisissez les produits dans la section Produits, ajoutez-les au panier (icône en haut à droite), puis cliquez sur « Passer au paiement ». Vous pouvez payer via WhatsApp, PayPal ou carte (Nexi).",
    writeWhatsAppLabel: "Écrivez-nous sur WhatsApp",

    hoursIntro: "Nos horaires :",

    locationTemplate: "Vous nous trouvez à {{ADDRESS}}.",
    goToContactsLabel: "Voir les contacts",

    horecaText: "Nous réalisons des produits personnalisés pour les bars, hôtels, restaurants et professionnels Horeca. Racontez-nous votre projet dans le formulaire dédié.",
    goToHorecaLabel: "Voir MARÌ pour Horeca",

    humanText: "Bien sûr ! Écrivez-nous directement sur WhatsApp, nous vous répondrons dès que possible.",

    fallbackText: "Je ne suis pas sûr d'avoir bien compris ! Je peux vous aider pour les produits, les ingrédients, les formats, la conservation, la livraison ou les commandes. Ou écrivez-nous directement sur WhatsApp.",

    describeProduct: {
      ingredientPrefix: "Ingrédient vedette : ",
      sizesPrefix: "Formats : ",
      flavorsPrefix: "Parfums disponibles : ",
      pricePrefix: "Prix indicatif : ",
      priceUnknown: "Prix à confirmer sur WhatsApp.",
      conservationPrefix: "Conservation : ",
    },

    describeIngredient: {
      foundInPrefix: "Vous le retrouvez dans : ",
      featuredInPrefix: "C'est l'ingrédient vedette de : ",
    },
  },
};

export default fr;
