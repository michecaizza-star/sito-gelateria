// Dizionario italiano — fonte di verità per la struttura (il tipo
// Dictionary viene derivato da questo file: en/es/fr devono rispettare
// esattamente le stesse chiavi).

const it = {
  nav: {
    links: [
      { href: "/#storia", label: "Storia" },
      { href: "/#prodotti", label: "Prodotti" },
      { href: "/#materie-prime", label: "Materie prime" },
      { href: "/#solo-sicilia", label: "Solo Sicilia" },
      { href: "/#horeca", label: "Horeca" },
      { href: "/#contatti", label: "Contatti" },
    ],
    cta: "Tastalu — Ordina",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    openCart: "Apri carrello",
  },

  languagePicker: {
    eyebrow: "Benvenuta/o su MARÌ",
    title: "Scegli la tua lingua",
    subtitle: "Potrai cambiarla in qualsiasi momento.",
  },

  cookieBanner: {
    title: "La tua privacy, prima di tutto",
    descriptionPre: "Usiamo solo cookie tecnici necessari al funzionamento del sito (es. carrello). Con il tuo consenso potremmo in futuro usare anche cookie statistici e di marketing per migliorare l'esperienza. Puoi leggere i dettagli nella",
    descriptionLink: "Cookie Policy",
    necessaryLabel: "Necessari",
    necessaryNote: "(sempre attivi)",
    statisticsLabel: "Statistici",
    marketingLabel: "Marketing",
    acceptAll: "Accetta tutti",
    rejectAll: "Rifiuta",
    customize: "Personalizza",
    savePreferences: "Salva preferenze",
  },

  common: {
    aiDisclosureImages: "Immagini generate con intelligenza artificiale, a scopo illustrativo.",
    aiDisclosureProducts: "Immagini dei prodotti generate con intelligenza artificiale, a scopo illustrativo.",
  },

  hero: {
    kicker: "Campobello di Licata · Sicilia",
    claim: "Tastalu.",
    tagline: "Prodotti artigianali. Materie prime siciliane. Solo Sicilia.",
    ctaWhatsApp: "Ordina su WhatsApp",
    ctaDiscover: "Scopri MARÌ",
    scrollAria: "Scorri per scoprire di più",
  },

  tastalu: {
    eyebrow: "Il nostro claim",
    title: "Tastalu",
    p1: "In Sicilia basta una parola.",
    p2: "“Tastalu” significa “assaggialo”, “provalo”. È quella parola semplice che si usa quando vuoi condividere qualcosa di buono con qualcuno.",
    p3: "Per MARÌ è diventata un invito a qualcosa di più grande: scoprire un prodotto attraverso la terra da cui nasce, le materie prime con cui viene realizzato e le persone che continuano a lavorarle.",
    p4: "Tastalu. Assaggia la Sicilia.",
    marquee: ["TASTALU", "SICILIA", "MATERIE PRIME", "TRADIZIONE"],
  },

  story: {
    eyebrow: "La nostra storia",
    title: "Ci sono nomi che non hanno bisogno di essere spiegati.",
    paragraphs: [
      "**MARÌ** è uno di questi.",
      "È un nome che ci accompagna da sempre. Un richiamo semplice, familiare, pronunciato così tante volte da diventare parte dei nostri ricordi: *“Marì…”*",
      "Una parola quotidiana, di quelle che con il tempo finiscono per custodire molto più di ciò che dicono.",
      "E spesso, subito dopo, arrivava un invito. Quando c'era qualcosa di buono, qualcosa appena fatto o semplicemente qualcosa che valeva la pena condividere, veniva naturale dire: *“Marì, tastalu.”* Assaggialo. Provalo.",
      "MARÌ nasce da qui. Da un ricordo, ma soprattutto da un modo di intendere il cibo: **fare qualcosa di buono e avere subito voglia di farlo assaggiare.**",
      "È lo stesso spirito che da oltre quindici anni accompagna il nostro lavoro a **Campobello di Licata**, dove siamo nati come bar, pasticceria e gelateria.",
      "Oggi quella storia prende una forma nuova. MARÌ nasce per continuare ciò che abbiamo sempre fatto, ma con una scelta ancora più precisa: **partire dalla nostra terra.**",
      "Dalle mandorle, dalla ricotta, dagli agrumi, dalla frutta, dalle ricette e dalle materie prime che la Sicilia ci offre. Valorizzarle, trasformarle e raccontarle attraverso ciò che sappiamo fare.",
      "Con l'ambizione di partire da Campobello di Licata e portare, un giorno, questi sapori anche più lontano.",
      "**Solo Sicilia** è la scelta. **TASTALU** è l'invito.",
      "Perché, in fondo, tutto è cominciato così.",
    ],
    quote: "“Marì, tastalu.”",
    quoteGloss: "Assaggialo. Provalo.",
    quoteFooter: "Una storia di famiglia, diventata un invito ad assaggiare la Sicilia.",
  },

  soloSicilia: {
    eyebrow: "La nostra filosofia",
    title: "Solo Sicilia.",
    p1: "Prima di cercare altrove, guardiamo qui.",
    p2: "MARÌ nasce dalla volontà di valorizzare quello che la nostra terra sa produrre. Ingredienti, ricette, produttori e tradizioni siciliane sono il punto di partenza dei nostri prodotti.",
    p3: "Quando possibile scegliamo materie prime locali e filiere vicine, con l'obiettivo di costruire nel tempo prodotti sempre più legati alla nostra terra.",
  },

  materiePrime: {
    eyebrow: "Le materie prime",
    title: "Tutto parte da qui.",
    description: "Prima di cercare lontano, guardiamo intorno a noi.",
    usedInPrefix: "La trovi in",
    ingredients: {
      miele: {
        name: "Miele",
        origin: "Campobello di Licata · AG",
        story: "Miele locale dal gusto pieno e aromatico, con delicate note floreali e una dolcezza che cambia seguendo le fioriture.",
        usedIn: "Dolci della tradizione",
      },
      mandorle: {
        name: "Mandorle",
        origin: "Campobello di Licata · AG",
        story: "Mandorle dal sapore intenso e dalla consistenza croccante. Un ingrediente semplice, coltivato da sempre nelle campagne intorno a noi.",
        usedIn: "Paste di mandorla, Frutta martorana",
      },
      pistacchio: {
        name: "Pistacchio",
        origin: "Raffadali · AG",
        story: "Pistacchio dal gusto profondo e persistente, con note naturalmente tostate e un profilo aromatico che non ha bisogno di essere corretto.",
        usedIn: "Produzioni presenti e future",
      },
      arance: {
        name: "Arance",
        origin: "Ribera · AG",
        story: "Dolci, succose e intensamente profumate. Arance che portano nelle nostre ricette tutta la freschezza degli agrumeti di Ribera.",
        usedIn: "Crostate artigianali",
      },
      limoni: {
        name: "Limoni",
        origin: "Siracusa · SR",
        story: "Scorza ricca di oli essenziali, profumo intenso e una freschezza netta. Pochi ingredienti riescono a farsi riconoscere così facilmente.",
        usedIn: "Crostate artigianali",
      },
      farina: {
        name: "Farina",
        origin: "Provincia di Agrigento",
        story: "Farina da grano coltivato nel territorio, scelta per dare alle nostre preparazioni struttura, fragranza e un sapore autentico.",
        usedIn: "Biscotti Regina, Zuccotti, Buccellati",
      },
      zucchine: {
        name: "Zucchine",
        origin: "Produzione locale",
        story: "Coltivate vicino a noi e raccolte seguendo la stagione. Una materia prima semplice, legata alle ricette che appartengono alla nostra tradizione.",
        usedIn: null as string | null,
      },
      fichi: {
        name: "Fichi",
        origin: "Catania · CT",
        story: "Fichi dalla polpa morbida, carnosa e naturalmente dolce. Un gusto pieno che raggiunge il suo meglio quando il frutto è perfettamente maturo.",
        usedIn: "Buccellati",
      },
    },
  },

  territorio: {
    eyebrow: "Il territorio",
    title: "Nasciamo qui.",
    paragraph: "Da un piccolo paese dell'entroterra agrigentino, lontano dalle rotte turistiche, raccontiamo una Sicilia agricola e produttiva: campagne, terra, persone e lavorazioni che continuano una tradizione lunga quindici anni.",
    trail: [
      { label: "Campobello di Licata", detail: "Dove tutto nasce" },
      { label: "Agrigento", detail: "La nostra provincia" },
      { label: "Sicilia", detail: "La nostra materia prima" },
    ],
  },

  horeca: {
    eyebrow: "MARÌ per Horeca",
    title: "Il tuo prodotto. Fatto da noi.",
    p1Strong: "dolci, biscotti e specialità artigianali personalizzate",
    p1Rest: "per bar, hotel, ristoranti, caffetterie e attività che vogliono offrire qualcosa di proprio.",
    p2: "Partiamo dalle esigenze del locale per creare un prodotto su misura: dalla ricetta al formato, fino alla presentazione e al packaging.",
    p3Pre: "Possiamo personalizzare prodotti già presenti nel mondo MARÌ oppure sviluppare",
    p3Strong: "referenze dedicate",
    p3Rest: ", pensate esclusivamente per la tua attività.",
    p4: "Biscotti per accompagnare il caffè, piccola pasticceria, prodotti da colazione, monoporzioni, crostate, specialità siciliane o una ricetta creata insieme.",
    p5Pre: "Sempre con la stessa filosofia:",
    p5Strong: "lavorazione artigianale e una particolare attenzione alle materie prime siciliane.",
    p6: "Hai in mente un prodotto? Parliamone.",
    formName: "Nome e cognome",
    formLocation: "Località",
    formType: "Tipo di attività",
    formTypePlaceholder: "Bar, hotel, ristorante, caffetteria…",
    formMessage: "Messaggio",
    submitIdle: "Richiedi una proposta →",
    submitSending: "Invio in corso…",
    thanksTitle: "Grazie!",
    thanksBody: "Abbiamo ricevuto la tua richiesta. Ti risponderemo il prima possibile per parlare del tuo progetto.",
    errorPre: "Qualcosa è andato storto. Riprova, oppure scrivici direttamente a",
  },

  newsletter: {
    label: "Newsletter",
    title: "Il 10% sul tuo primo ordine.",
    subtitleInline: "Iscriviti e ricevi subito via email il codice sconto per il tuo primo ordine da MARÌ.",
    subtitlePopup: "Iscriviti alla newsletter e ricevi subito via email il codice sconto per il tuo primo ordine da MARÌ.",
    disclaimerInline: "Iscrivendoti accetti di ricevere comunicazioni da MARÌ. Nessuno spam, puoi disiscriverti quando vuoi.",
    disclaimerPopup: "Nessuno spam, puoi disiscriverti quando vuoi.",
    emailPlaceholder: "La tua email",
    submitIdle: "Iscrivimi",
    submitSending: "Invio…",
    thanks: "Grazie! Controlla la tua email — il codice sconto è in arrivo. 🍋",
    error: "Qualcosa è andato storto. Riprova più tardi.",
    autoresponseTemplate: "Ciao!\n\nGrazie per esserti iscritta/o alla newsletter MARÌ.\n\nEcco il tuo codice sconto del 10% sul primo ordine:\n\n{{CODE}}\n\nMenzionalo quando ci scrivi su WhatsApp per ordinare e te lo applichiamo subito.\n\nTastalu 🍋\nMARÌ — Solo Sicilia",
  },

  contact: {
    eyebrow: "Contatti",
    addressLabel: "Indirizzo",
    phoneLabel: "Telefono / WhatsApp",
    emailInfoLabel: "Email — info e richieste",
    emailInfoNote: "Domande generali, collaborazioni Horeca, newsletter.",
    emailSupportLabel: "Email — assistenza clienti",
    emailSupportNote: "Per chi ha già effettuato un ordine.",
    hoursLabel: "Orari di apertura",
    orderWhatsApp: "Ordina su WhatsApp →",
    openingHours: [
      { day: "Lunedì – Giovedì", hours: "07:00 – 21:30" },
      { day: "Venerdì – Sabato", hours: "07:00 – 23:00" },
      { day: "Domenica", hours: "08:00 – 21:30" },
    ],
  },

  footer: {
    rights: "Tutti i diritti riservati",
    whatsApp: "WhatsApp",
    instagram: "Instagram",
    contacts: "Contatti",
    privacy: "Privacy",
    cookie: "Cookie",
    terms: "Termini e condizioni",
  },

  products: {
    eyebrow: "Solo Sicilia",
    title: "I nostri prodotti",
    description: "Ogni prodotto nasce da un ingrediente protagonista e da una lavorazione artigianale, quotidiana, senza scorciatoie.",
    worldImageCaption: "Il mondo MARÌ, in un unico sguardo.",
    comingSoonLabel: "In arrivo",
    comingSoon: ["Gelati", "Granite", "Brioche", "Prodotti stagionali"],
    discoverPrefix: "Scopri",
    ingredientPrefix: "Materia prima protagonista:",
    groupLabels: {
      "Dolci tipici": "Dolci tipici",
      "Biscotti siciliani": "Biscotti siciliani",
      "Specialità Marì": "Specialità Marì",
    } as Record<string, string>,
    items: {
      "biscotti-regina": {
        name: "Biscotti Regina",
        description: "Biscotti di frolla ricoperti di sesamo, tostato fino a diventare fragrante. Un incontro tra la friabilità della pasta e il gusto intenso della giuggiulena.",
        ingredient: "Sesamo e grano siciliano",
        conservation: "In luogo fresco e asciutto, in contenitore ermetico, lontano da fonti di calore e umidità.",
        story: "Il protagonista non è il biscotto: è il seme. Il sesamo, in Sicilia chiamato **giuggiulena**, è arrivato da lontano attraverso le antiche rotte del Mediterraneo e, una volta entrato nella cucina dell'isola, ha trovato un posto praticamente ovunque.\n\nA Palermo finisce anche sopra un biscotto di pasta frolla — ma non come decorazione: tutto intorno. Ogni biscotto viene passato nel sesamo prima di entrare in forno; il calore lo tosta e sprigiona quel profumo che arriva prima ancora del morso.\n\nA Palermo diventano *reginelle*, mentre in siciliano sono conosciuti come *viscotti ca gigiulena*: biscotti con il sesamo.\n\n*Una storia piccola, ma bellissima. Perché racconta una cosa tipicamente siciliana: prendere qualcosa arrivato da lontano e farlo diventare così nostro da dimenticarci quasi che un tempo venisse da altrove.*",
      },
      zuccotti: {
        name: "Zuccotti",
        description: "Piccoli dolci di frolla con un ripieno di mandorle, zuccata e cannella. Un guscio semplice che, appena si rompe, rivela tutti i suoi profumi.",
        ingredient: "Ricetta antica siciliana",
        conservation: "In luogo fresco e asciutto, in contenitore ermetico, lontano da fonti di calore e umidità.",
        story: "Qui la storia non parla di Firenze e nemmeno dello zuccotto rinascimentale: parla di **zuccata**. In Sicilia la zucca viene trasformata lentamente — candita, lasciata riposare, fatta diventare morbida, lucida e intensamente dolce — e poi incontra quello che la pasticceria siciliana conosce bene: mandorle e cannella.\n\nIl ripieno viene racchiuso nella pasta frolla e nasce uno di quei dolci che, a prima vista, sembrano semplici. Ma il nome racconta già cosa nascondono: lo spezzi e trovi la zuccata, la mandorla, il profumo della cannella.\n\nNon è un dolce nato per stupire con l'apparenza. È l'opposto.\n\n*È uno di quei dolci siciliani che ti obbligano a rompere la superficie per scoprire la storia che c'è dentro.*",
      },
      buccellati: {
        name: "Buccellati",
        description: "Frolla ripiena di fichi secchi, mandorle, agrumi e spezie. Un dolce nato dalla dispensa siciliana e diventato un simbolo delle feste.",
        ingredient: "Fichi e frutta secca",
        conservation: "In luogo fresco e asciutto, in contenitore ermetico; una volta aperta la confezione, consumare preferibilmente entro pochi giorni.",
        story: "Molto prima che il buccellato diventasse un dolce siciliano di Natale, esisteva il **buccellatum** romano: un pane semplice, asciutto, fatto per durare. Lo portavano con sé i legionari, lo mangiavano i naviganti — doveva essere facile da trasportare e soprattutto non rovinarsi rapidamente. Il nome stesso viene da *buccella*, boccone.\n\nPoi quel pane attraversa i secoli e arriva in Sicilia, e qui cambia completamente vita: la pasta si arricchisce e dentro entrano i sapori della dispensa — fichi secchi, mandorle, noci, scorze d'agrumi, spezie.\n\nQuello che era nato per accompagnare un viaggio diventa il dolce delle feste: da pane da viaggio a dolce da mettere al centro della tavola.\n\n*Non è una cattiva evoluzione.*",
      },
      "paste-di-mandorla": {
        name: "Paste di mandorla",
        description: "Mandorle finemente lavorate con zucchero per ottenere una pasta morbida e profumata. È da qui che nascono alcuni dei dolci più iconici della pasticceria siciliana.",
        ingredient: "Mandorla siciliana",
        conservation: "In luogo fresco e asciutto, in contenitore ermetico a temperatura ambiente.",
        story: "Prima di diventare un biscotto, la mandorla ha fatto un viaggio. Le tecniche di lavorazione della frutta secca e dello zucchero arrivano in Sicilia anche attraverso la cultura araba; poi entrano nei conventi, dove le monache trasformano quella conoscenza in una vera arte.\n\nMandorle finemente macinate, zucchero, acqua: niente di più. Eppure da quell'impasto nasce un mondo intero. La pasta viene modellata, colorata, trasformata in frutti, pecorelle, dolci delle feste — diventa persino il rivestimento della cassata.\n\nA Palermo, il lavoro delle monache della **Martorana** è così importante che il nome del convento finisce per diventare il nome stesso del prodotto.\n\n*Una mandorla, da sola, non raccontava ancora nulla: fu la mano dell'uomo a insegnarle quante storie poteva diventare.*",
      },
      "ciambelle-siciliane": {
        name: "Ciambelle siciliane",
        description: "Ciambelle di pasta dolce, dorate e fragranti, nate dalle antiche ricette delle case siciliane. Semplici da vedere, difficili da dimenticare.",
        ingredient: "Ricetta della tradizione",
        conservation: "A temperatura ambiente in contenitore chiuso; da consumare preferibilmente entro 2-3 giorni per apprezzarne al meglio la morbidezza.",
        story: "Questa è la storia che terrei più vicina alle persone, perché le ciambelle non appartengono alle grandi tavole dei re: appartengono alle case. Alle ricette che passavano da una madre a una figlia, da una nonna a una nipote, spesso senza essere mai scritte.\n\nUna ciambella semplice, preparata con ingredienti che una famiglia poteva avere in casa — e proprio per questo ogni paese poteva avere la sua. La forma ad anello, il profumo appena uscita dal forno, la consistenza asciutta che la rendeva perfetta da conservare.\n\nNon era un dolce da fotografare. Era un dolce da tenere in dispensa, e magari qualcuno arrivava a casa, apriva il contenitore e ne prendeva una senza nemmeno chiedere.\n\n*Perché certe ricette non diventano tradizione quando finiscono nei libri: diventano tradizione quando nessuno sente il bisogno di chiedere chi le ha inventate.*",
      },
      "crostate-artigianali": {
        name: "Crostate artigianali",
        description: "Una frolla friabile che racchiude marmellate siciliane, preparate con la frutta e gli agrumi della nostra terra. Un classico che cambia sapore con ogni stagione.",
        ingredient: "Frutta siciliana",
        conservation: "A temperatura ambiente in contenitore chiuso per 2-3 giorni; una volta tagliate, si consiglia di conservarle in frigorifero.",
        story: "Nel 1570, a Roma, il cuoco **Bartolomeo Scappi** pubblica *Opera*, uno dei più importanti ricettari del Rinascimento. Tra le sue pagine c'è un intero capitolo dedicato alle crostate — e qui arriva la sorpresa: quelle crostate non sono necessariamente dolci. Scappi le prepara con funghi, frutta, formaggi, carne, spezie, zucchero; alcune sono ricoperte da strisce di pasta, proprio come quelle che riconosciamo ancora oggi.\n\nLa crostata, quindi, non nasce come il dolce alla marmellata della domenica: nasce molto prima, come un'idea — una pasta che racchiude qualcosa.\n\nPoi i secoli fanno il resto. La frutta prende il posto della carne, arrivano confetture e creme, la pasta diventa friabile, e quella vecchia idea del Rinascimento arriva fino alle nostre tavole.\n\n*Una crostata cambia ripieno, ma non cambia mai il suo modo di raccontare ciò che c'è dentro.*",
      },
      "sbriciolata-ricotta": {
        name: "Sbriciolata alla ricotta",
        description: "Frolla friabile, tante briciole dorate e un ripieno morbido al centro. Si spezza, si condivide e difficilmente ci si ferma alla prima fetta.",
        ingredient: "Ricotta siciliana",
        conservation: "In frigorifero, per la presenza di ricotta fresca; consumare entro 2-3 giorni dall'acquisto.",
        story: "Questa storia, in realtà, comincia lontano dalla Sicilia. Nelle campagne mantovane, molto prima che arrivasse sulle tavole eleganti, esisteva una torta povera fatta con ciò che c'era: farina di mais, grassi e frutta secca. Era irregolare, grossolana, e soprattutto si rompeva.\n\nPoi la ricetta arriva alla corte dei Gonzaga, prima del Seicento: gli ingredienti si raffinano, entrano mandorle, zucchero e farina bianca. Ma la torta mantiene il suo carattere — non si taglia in fette perfette, si spezza.\n\nIl nome stesso viene da **brìsa**, \"briciola\" nel dialetto mantovano.\n\n*È curioso pensare che una preparazione nata nelle cucine contadine sia arrivata alla corte dei nobili senza perdere la sua caratteristica più importante: continuare a sbriciolarsi tra le mani.*",
      },
      "frutta-martorana": {
        name: "Frutta martorana",
        description: "Piccoli frutti modellati a mano con pasta di mandorla e dipinti uno a uno. Sembrano appena raccolti, ma nascondono un cuore tutto siciliano.",
        ingredient: "Mandorla siciliana",
        conservation: "In luogo fresco e asciutto, in contenitore chiuso; si conserva bene anche per diverse settimane.",
        story: "C'è una leggenda che sembra uscita da una favola. Palermo, un convento, la fine dell'autunno: arriva la notizia che un sovrano vuole vedere il meraviglioso giardino delle monache della **Martorana**. Ma è la stagione sbagliata — gli alberi sono spogli, i frutti non ci sono più.\n\nE allora le monache fanno qualcosa di impensabile: prendono mandorle e zucchero e cominciano a modellare la pasta. Arance, limoni, fichi, pere — le colorano una a una e le appendono agli alberi. Da lontano, il giardino sembra tornato improvvisamente vivo. Solo avvicinandosi si scopre l'inganno: non era frutta, era pasta di mandorle.\n\nLa storia è una leggenda, ma il legame con i monasteri palermitani e la tradizione della pasta di mandorle è antico e documentato.\n\n*E ancora oggi la Martorana è legata alla Festa dei Morti, quando quei piccoli frutti tornano a riempire le pasticcerie siciliane.*",
      },
      croccante: {
        name: "Croccante",
        description: "Mandorle tostate o pistacchio, avvolti nel caramello e lavorati fino a diventare sottili e croccanti. Pochi ingredienti, un morso deciso — con il pistacchio il gusto intenso arriva subito, senza troppi giri.",
        ingredient: "Mandorla o pistacchio siciliano",
        conservation: "In luogo fresco e asciutto, in contenitore ermetico, lontano dall'umidità.",
        story: "Prima di essere un dolce, il croccante era soprattutto un modo intelligente di conservare: frutta secca, miele o zucchero, ingredienti preziosi, nutrienti e capaci di durare. In Sicilia questa tradizione incontra anche l'eredità della cucina araba — è da questo mondo che viene fatta risalire la **cubaita**, il croccante tradizionale dell'isola, il cui nome è collegato all'arabo *qubbayt*.\n\nPoi arriva il fuoco. Lo zucchero o il miele diventano caramello, la frutta secca viene incorporata, tutto viene steso rapidamente prima che indurisca — e quello che pochi istanti prima era morbido diventa una lastra croccante.\n\n*È quasi una piccola magia della cucina antica: calore, zucchero e frutta secca, tre cose semplici, trasformate in qualcosa che resiste al tempo.*",
      },
    } as Record<string, { name: string; description: string; ingredient: string; conservation: string; story: string }>,
  },

  addToCart: {
    flavorLabel: "Gusto",
    sizeLabel: "Formato",
    addButton: "Aggiungi al carrello",
    addedButton: "Aggiunto",
  },

  askInfo: {
    linkLabel: "Chiedi info",
    howTitle: "Come vuoi chiedere?",
    chatbotOption: "Scrivi al nostro assistente",
    whatsappOption: "Scrivi su WhatsApp",
  },

  productDetail: {
    storyLabel: "La storia",
    processLabel: "Il processo",
    processPlaceholder: "Presto racconteremo qui, passo per passo, come nasce questo prodotto nel nostro laboratorio.",
    ingredientsLabel: "Gli ingredienti",
    questionsLabel: "Hai altre domande su questo prodotto?",
    nutritionLabel: "Valori nutrizionali",
    nutritionSubtitle: "Valori medi per 100 g di prodotto — indicativi, in attesa dei dati reali di analisi.",
    nutritionFields: {
      energy: "Energia",
      fat: "Grassi",
      saturatedFat: "di cui acidi grassi saturi",
      carbs: "Carboidrati",
      sugars: "di cui zuccheri",
      fiber: "Fibre",
      protein: "Proteine",
      salt: "Sale",
    },
    conservationLabel: "Conservazione",
  },
};

export default it;
export type Dictionary = typeof it;
