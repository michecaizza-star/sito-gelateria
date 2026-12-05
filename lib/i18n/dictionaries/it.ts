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

  legal: {
    backToHome: "← Torna alla homepage",
    cookiePolicyLabel: "Cookie Policy",
    privacyPolicyLabel: "Privacy Policy",
    termsLabel: "Termini e Condizioni di Vendita",
    privacyNoticeLabel: "informativa privacy",
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Ultimo aggiornamento: 14 settembre 2026",
      s1: {
        heading: "1. Titolare del trattamento",
        body: "Il Titolare del trattamento dei dati personali raccolti tramite questo sito è {{COMPANY}}, con sede legale in {{ADDRESS}} — P.IVA {{VAT}}. Per qualsiasi richiesta relativa ai tuoi dati personali puoi scrivere a {{EMAIL}}.",
      },
      s2: {
        heading: "2. Quali dati raccogliamo e perché",
        intro: "Raccogliamo solo i dati che ci fornisci direttamente compilando un modulo sul sito. Non utilizziamo cookie di profilazione né raccogliamo dati di navigazione a fini statistici o pubblicitari (vedi la nostra {{COOKIE_LINK}}).",
        items: [
          { term: "Ordini", body: "nome, cognome, telefono, indirizzo di spedizione ed eventuali note, raccolti al momento dell'acquisto per evadere l'ordine e concordare la consegna. Base giuridica: esecuzione di un contratto (art. 6.1.b GDPR)." },
          { term: "Profilo regalo (facoltativo)", body: "se scegli di personalizzare un ordine come regalo, nome, età indicativa, città e un breve racconto che ci lasci, usati solo per preparare la personalizzazione richiesta. Base giuridica: consenso, prestato compilando volontariamente il modulo (art. 6.1.a GDPR)." },
          { term: "Newsletter", body: "indirizzo email, raccolto per inviarti il codice sconto di benvenuto e, se lo desideri, comunicazioni promozionali successive. Base giuridica: consenso (art. 6.1.a GDPR); puoi revocarlo in qualsiasi momento tramite il link presente in ogni email o scrivendoci." },
          { term: "Richieste Horeca", body: "nome, località, tipo di attività e messaggio, raccolti tramite il modulo dedicato per rispondere a richieste di collaborazione commerciale. Base giuridica: misure precontrattuali su tua richiesta (art. 6.1.b GDPR)." },
        ],
      },
      s3: {
        heading: "3. Ordini su WhatsApp",
        body: "Se completi l'ordine tramite il pulsante \"Ordina su WhatsApp\", il riepilogo dell'ordine e i dati di spedizione che hai inserito vengono inclusi in un messaggio che si apre nella tua app WhatsApp: sei tu a inviarlo direttamente al nostro numero, come faresti con qualsiasi altro contatto. Quel messaggio resta nella conversazione WhatsApp tra te e noi, soggetta all'informativa privacy di WhatsApp (WhatsApp Ireland Limited, gruppo Meta).",
      },
      s4: {
        heading: "4. A chi comunichiamo i tuoi dati",
        body: "Questo sito è pubblicato come sito statico, senza un proprio server o database: non conserviamo i tuoi dati su nostri sistemi. I dati che invii tramite i moduli del sito (newsletter, profilo regalo, richieste Horeca) vengono recapitati alla nostra casella email attraverso un servizio esterno di inoltro moduli (formsubmit.co), che agisce come responsabile del trattamento limitatamente a questa attività di trasmissione. Se paghi con PayPal, i dati necessari alla transazione sono trattati direttamente da PayPal (Europe) S.à r.l. et Cie, S.C.A., secondo la sua {{PAYPAL_LINK}}; non vediamo né conserviamo mai il numero della tua carta o i dati del tuo conto PayPal. Non vendiamo né cediamo i tuoi dati a terzi per finalità di marketing.\n\nAlcuni di questi fornitori (formsubmit.co, PayPal, WhatsApp/Meta) possono trattare i dati anche al di fuori dello Spazio Economico Europeo; in tal caso il trasferimento avviene sulla base delle garanzie previste dagli articoli 44 e seguenti del GDPR (ad es. clausole contrattuali standard adottate dal fornitore).",
      },
      s5: {
        heading: "5. Per quanto tempo conserviamo i dati",
        body: "I dati di spedizione (nome, telefono, indirizzo, note) restano salvati temporaneamente nel tuo browser solo per la durata del checkout e vengono cancellati automaticamente non appena l'ordine viene inviato. I dati trasmessi via email tramite i moduli del sito vengono conservati nella nostra casella di posta per il tempo necessario a evadere la richiesta o l'ordine e, per gli ordini, per il periodo previsto dagli obblighi fiscali e contabili applicabili. L'iscrizione alla newsletter resta attiva fino a tua revoca del consenso.",
      },
      s6: {
        heading: "6. I tuoi diritti",
        body: "In qualità di interessato puoi, in qualsiasi momento, chiedere l'accesso ai tuoi dati personali, la rettifica o la cancellazione degli stessi, la limitazione del trattamento, opporti al trattamento o richiederne la portabilità, scrivendo a {{EMAIL}}. Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali ({{GARANTE_LINK}}) qualora ritenga che il trattamento violi la normativa applicabile.",
      },
      s7: {
        heading: "7. Conferimento dei dati",
        body: "Il conferimento dei dati richiesti in fase di checkout è necessario per completare l'ordine: senza di essi non possiamo spedire i prodotti. Il conferimento dei dati per newsletter, profilo regalo e richieste Horeca è invece facoltativo: puoi usare il sito e acquistare senza fornirli.",
      },
      s8: {
        heading: "8. Sicurezza",
        body: "Il sito viene servito esclusivamente via HTTPS. Non gestiamo né memorizziamo mai dati di pagamento (numero carta, CVV): questi sono trattati direttamente dai circuiti di pagamento (PayPal, e in futuro Nexi) secondo i loro standard di sicurezza, tra cui il protocollo PCI-DSS.",
      },
      s9: {
        heading: "9. Modifiche a questa informativa",
        body: "Possiamo aggiornare periodicamente questa informativa, ad esempio in caso di nuovi servizi o fornitori. La data dell'ultimo aggiornamento è indicata in cima alla pagina.",
      },
      s10: {
        heading: "10. Contatti",
        body: "Per qualsiasi domanda su questa Privacy Policy o sul trattamento dei tuoi dati, scrivici a {{EMAIL}}. Per i cookie e la memorizzazione locale del browser consulta la {{COOKIE_LINK}}.",
      },
    },
    cookie: {
      title: "Cookie Policy",
      lastUpdated: "Ultimo aggiornamento: 3 settembre 2026",
      managePreferencesButton: "Gestisci preferenze cookie",
      s1: {
        heading: "Cosa sono i cookie",
        body: "I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell'utente, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla visita successiva. Con \"cookie\" indichiamo qui, più in generale, anche altre tecnologie di memorizzazione locale come il localStorage del browser, che questo sito usa per alcune funzionalità.",
      },
      s2: {
        heading: "Cookie tecnici (sempre attivi)",
        intro: "Questo sito utilizza esclusivamente memorizzazione locale (localStorage) strettamente necessaria al funzionamento delle sue funzionalità di base, per cui la normativa non richiede il consenso preventivo dell'utente:",
        items: [
          { term: "Carrello", body: "memorizza i prodotti aggiunti al carrello, così da non perderli passando da una pagina all'altra del sito." },
          { term: "Dati di spedizione e nota d'ordine", body: "durante il checkout, nome, telefono, indirizzo e un'eventuale nota vengono salvati temporaneamente sul tuo dispositivo per non farteli riscrivere se torni indietro. Vengono cancellati automaticamente non appena l'ordine viene inviato (su WhatsApp o PayPal)." },
          { term: "Codice sconto", body: "ricorda un eventuale codice sconto applicato al carrello." },
          { term: "Preferenze del popup newsletter", body: "ricorda se hai già visto o chiuso il popup di iscrizione, per non mostrartelo ripetutamente." },
          { term: "Scelta sui cookie", body: "memorizza le preferenze espresse tramite il banner cookie (quali categorie hai accettato), così da non richiederle a ogni visita." },
        ],
      },
      s3: {
        heading: "Cookie statistici e di marketing",
        body: "Al momento questo sito non installa cookie statistici (es. analisi del traffico) né di marketing/profilazione, e non utilizza pixel o script di terze parti a fini pubblicitari. Se in futuro dovessimo introdurne, aggiorneremo questa pagina e richiederemo il tuo consenso preventivo tramite il banner cookie, che potrai sempre modificare dal pulsante \"Gestisci preferenze cookie\" qui sopra.",
      },
      s4: {
        heading: "Cookie di terze parti — PayPal",
        body: "Se scegli di pagare con PayPal, il modulo di pagamento è fornito direttamente da PayPal e incorporato nella pagina di checkout: PayPal può impostare propri cookie tecnici e di sicurezza necessari a completare il pagamento, secondo la sua {{PAYPAL_LINK}}. Questi cookie vengono caricati solo quando selezioni PayPal come metodo di pagamento, non durante la normale navigazione del sito.",
      },
      s5: {
        heading: "Link e servizi esterni",
        body: "Il sito include collegamenti a WhatsApp, Instagram e Facebook: si tratta di semplici link che aprono i rispettivi servizi in una nuova scheda, senza incorporare widget o contenuti di queste piattaforme nelle pagine, che quindi non impostano cookie propri finché non li visiti direttamente. Diverso è il caso di PayPal, descritto sopra, e dell'invio dei moduli (newsletter, richieste Horeca): per come funziona il sito (senza un proprio server), questi moduli vengono recapitati tramite un fornitore esterno — dettagli nella nostra {{PRIVACY_LINK}}.",
      },
      s6: {
        heading: "Come gestire le preferenze",
        body: "Puoi modificare in qualsiasi momento la tua scelta usando il pulsante \"Gestisci preferenze cookie\" in cima a questa pagina, oppure cancellare i dati di navigazione salvati dal sito direttamente dalle impostazioni del tuo browser.",
      },
      s7: {
        heading: "Contatti",
        body: "Per qualsiasi domanda su questa Cookie Policy, puoi scriverci all'indirizzo {{EMAIL}}. Per informazioni sul trattamento dei dati personali, consulta la nostra {{PRIVACY_LINK}}.",
      },
    },
    termini: {
      title: "Termini e Condizioni di Vendita",
      lastUpdated: "Ultimo aggiornamento: 14 settembre 2026",
      s1: {
        heading: "1. Oggetto",
        body: "Le presenti Condizioni Generali di Vendita disciplinano l'acquisto dei prodotti offerti sul sito MARÌ da parte di clienti consumatori, ai sensi del Codice del Consumo (D.Lgs. 206/2005) e del D.Lgs. 70/2003 sul commercio elettronico. Effettuando un ordine, il Cliente dichiara di aver letto e accettato integralmente queste condizioni.",
      },
      s2: {
        heading: "2. Il Venditore",
        body: "{{COMPANY}}, con sede legale in {{ADDRESS}} — P.IVA {{VAT}}. Contatti: {{EMAIL}}, {{PHONE}}.",
      },
      s3: {
        heading: "3. Prodotti",
        body: "I prodotti MARÌ sono realizzati artigianalmente: per loro natura possono presentare lievi variazioni di forma, colore e peso rispetto alle immagini del sito, che hanno valore puramente illustrativo (alcune sono generate con intelligenza artificiale). I prodotti possono contenere allergeni (tra cui frutta a guscio, sesamo, glutine, uova, latte); per informazioni dettagliate su ingredienti e allergeni di uno specifico prodotto, contattaci prima di procedere all'acquisto in caso di intolleranze o allergie. La disponibilità dei prodotti è soggetta a verifica al momento dell'ordine.",
      },
      s4: {
        heading: "4. Prezzi",
        body: "I prezzi indicati sul sito sono espressi in Euro e si intendono comprensivi di IVA. Le spese di spedizione sono indicate separatamente prima della conferma dell'ordine e sono {{SHIPPING_COST}} € per ordine, gratuite per ordini superiori a {{FREE_SHIPPING}} €. Ci riserviamo il diritto di modificare i prezzi in qualsiasi momento, fermo restando che il prezzo applicato a un ordine già confermato non subirà variazioni.",
      },
      s5: {
        heading: "5. Modalità di pagamento",
        body: "Il pagamento può essere effettuato tramite carta di credito/debito, con transazione gestita in modo sicuro dal circuito Nexi, o tramite gli altri metodi eventualmente indicati in fase di checkout. L'addebito avviene alla conferma dell'ordine; nessun dato della carta di pagamento viene memorizzato sui nostri sistemi.",
      },
      s6: {
        heading: "6. Spedizione e consegna",
        body: "Spediamo attualmente sul territorio italiano. I tempi di consegna indicati in fase d'ordine sono indicativi e decorrono dalla conferma dell'ordine; eventuali ritardi del corriere non dipendenti dalla nostra volontà non costituiscono inadempimento. Trattandosi di prodotti alimentari deperibili, il rischio di perdita o danneggiamento passa al Cliente al momento della consegna del pacco, conformemente all'art. 63 del Codice del Consumo.",
      },
      s7: {
        heading: "7. Diritto di recesso",
        body: "Il Codice del Consumo riconosce generalmente al consumatore un diritto di recesso di 14 giorni per gli acquisti online. Tuttavia, ai sensi dell'art. 59, comma 1, lett. d) del Codice del Consumo, tale diritto è escluso per i beni alimentari deperibili o che rischiano di deteriorarsi o scadere rapidamente: i prodotti da forno MARÌ rientrano in questa categoria, pertanto il diritto di recesso non è applicabile agli ordini effettuati sul sito. Restano fermi i diritti del Cliente in caso di prodotto difettoso, danneggiato in spedizione o non conforme a quanto ordinato — vedi la sezione \"Garanzia e reclami\" qui sotto.",
      },
      s8: {
        heading: "8. Garanzia e reclami",
        body: "Se un prodotto arriva danneggiato, difettoso o non corrispondente all'ordine, contattaci entro 48 ore dalla consegna scrivendo a {{EMAIL}} o su WhatsApp, allegando quando possibile una foto del prodotto e della confezione. Valuteremo la sostituzione del prodotto o il rimborso, secondo quanto previsto dalla garanzia legale di conformità del Codice del Consumo.",
      },
      s9: {
        heading: "9. Legge applicabile e foro competente",
        body: "Le presenti condizioni sono regolate dalla legge italiana. Per i clienti che rivestono la qualità di consumatori, è competente in via esclusiva il foro del luogo di residenza o domicilio del consumatore, ai sensi dell'art. 33, comma 2, lett. u) del Codice del Consumo.\n\nIn caso di controversia, il consumatore residente nell'UE può inoltre rivolgersi alla piattaforma europea di risoluzione delle controversie online (ODR), disponibile all'indirizzo {{ODR_LINK}}.",
      },
      s10: {
        heading: "10. Modifiche alle condizioni",
        body: "Ci riserviamo il diritto di aggiornare periodicamente queste condizioni. Ogni ordine resta comunque disciplinato dalla versione delle condizioni in vigore al momento in cui è stato effettuato.",
      },
      s11: {
        heading: "11. Contatti",
        body: "Per qualsiasi domanda su ordini, prodotti o su queste condizioni, scrivici a {{EMAIL}}. Per il trattamento dei tuoi dati personali consulta la {{PRIVACY_LINK}} e la {{COOKIE_LINK}}.",
      },
    },
  },

  checkout: {
    closeAria: "Chiudi",
    gift: {
      title: "Un piccolo regalo, solo per te",
      subtitle: "Prima di procedere al pagamento, se vuoi raccontaci qualcosa di te: prepareremo una sorpresa pensata apposta, da consegnarti insieme al tuo ordine. Campo facoltativo.",
      nameLabel: "Nome",
      surnameLabel: "Cognome",
      ageLabel: "Età",
      whereLabel: "Dove vivi",
      tellUsLabel: "Raccontaci qualcosa di te",
      continueButton: "Continua →",
      skipButton: "Salta questo passaggio",
    },
    shipping: {
      title: "Dove consegniamo il tuo ordine?",
      subtitle: "Ci servono questi dati per organizzare la consegna. Li ricorderemo per i tuoi prossimi ordini.",
      nameLabel: "Nome",
      surnameLabel: "Cognome",
      phoneLabel: "Telefono",
      addressLabel: "Indirizzo (via e civico)",
      cityLabel: "Città",
      provinceLabel: "Provincia",
      capLabel: "CAP",
      capDisabledHint: "Seleziona prima la città",
      deliveryInfoLabel: "Info aggiuntive per la consegna (facoltativo)",
      deliveryInfoPlaceholder: "Es. citofono, piano, punto di riferimento…",
      incompleteError: "Compila tutti i campi (tranne le info aggiuntive, facoltative).",
      continueButton: "Continua →",
    },
    comboboxLoading: "Caricamento…",
    comboboxTypePlaceholder: "Inizia a scrivere…",
    done: {
      title: "Grazie!",
      body: "Il tuo ordine è stato inviato. Ti risponderemo al più presto — Tastalu.",
      closeButton: "Chiudi",
    },
    choose: {
      title: "Come vuoi completare l'ordine?",
      totalLabel: "Totale:",
      totalTBD: "da confermare",
      termsPrefix: "Ho letto e accetto i",
      termsLink: "Termini e Condizioni di Vendita",
      termsAnd: "e la",
      privacyLink: "Privacy Policy",
      whatsappButton: "Ordina su WhatsApp",
      paypalButton: "Paga con PayPal",
      cardButtonActive: "Paga con carta — pagamento sicuro Nexi",
      cardButtonInactive: "Paga con carta — presto disponibile",
      cardTooltip: "Pagamento con carta non ancora attivo: usa WhatsApp o PayPal nel frattempo.",
      onlinePaymentNote: "Il pagamento online richiede prezzi confermati per tutti i prodotti nel carrello.",
      backButton: "← Scegli un altro metodo",
    },
  },

  cart: {
    title: "Il tuo carrello",
    closeAria: "Chiudi carrello",
    emptyMessage: "Il carrello è vuoto. Esplora i nostri prodotti e aggiungi qualcosa da assaggiare.",
    removeAria: "Rimuovi",
    decreaseAria: "Diminuisci quantità",
    increaseAria: "Aumenta quantità",
    priceTBD: "Prezzo da definire",
    noteLabel: "Note per l'ordine (facoltativo)",
    notePlaceholder: "Es. allergie, orario di ritiro, richieste particolari…",
    discountAppliedPrefix: "Codice",
    discountAppliedSuffix: "applicato",
    removeDiscount: "Rimuovi",
    discountPlaceholder: "Codice sconto",
    applyButton: "Applica",
    invalidCode: "Codice non valido.",
    subtotalLabel: "Subtotale",
    itemSingular: "articolo",
    itemPlural: "articoli",
    tbd: "Da definire",
    discountLabel: "Sconto",
    shippingLabel: "Spedizione",
    freeShipping: "Gratuita",
    totalLabel: "Totale",
    unknownPriceNote: "Alcuni prodotti non hanno ancora un prezzo pubblicato: confermeremo il totale (spedizione inclusa) con te su WhatsApp.",
    freeShippingRemainingPrefix: "Ti mancano",
    freeShippingRemainingSuffix: "per la spedizione gratuita.",
    checkoutButton: "Vai al pagamento",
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

  chatbot: {
    openAria: "Apri assistente MARÌ",
    closeAria: "Chiudi assistente MARÌ",
    closeButtonAria: "Chiudi",
    title: "Assistente MARÌ",
    inputPlaceholder: "Scrivi una domanda…",
    sendAria: "Invia",

    welcomeText: "Ciao! Sono l'assistente MARÌ 🍋 Chiedimi di prodotti, materie prime, formati, conservazione, spedizioni o ordini.",
    welcomeSuggestions: ["Che prodotti avete?", "Come si conservano i biscotti Regina?", "Come ordino?"],

    emptyText: "Dimmi pure! Posso aiutarti con prodotti, materie prime, formati, conservazione, spedizioni e ordini.",
    fallbackSuggestions: ["Che prodotti avete?", "Come ordino?", "Quanto costa la spedizione?"],

    capabilitiesText: "Sono l'assistente virtuale di MARÌ: rispondo usando le informazioni reali del sito (prodotti, materie prime, formati, prezzi, conservazione, spedizioni, sconti e ordini). Non sono una persona — per tutto il resto ti metto in contatto con noi su WhatsApp.",
    openWhatsAppLabel: "Apri WhatsApp",

    greetingText: "Ciao! Sono l'assistente MARÌ 🍋 Posso aiutarti con prodotti, ingredienti, formati, conservazione, spedizioni e ordini. Cosa vuoi sapere?",
    greetingSuggestions: ["Che prodotti avete?", "Che materie prime usate?", "Come ordino?"],

    thanksText: "Di nulla! Se hai altre domande sono qui. Tastalu! 🍋",

    discoverProductLabelPrefix: "Scopri ",
    discoverIngredientsLabel: "Scopri le materie prime",

    productListIntro: "Ecco i nostri prodotti:",
    productListOutro: "Chiedimi di uno in particolare per formati, prezzo e conservazione.",
    goToProductsLabel: "Vai ai prodotti",

    ingredientListIntro: "Le nostre materie prime, quasi tutte siciliane:",

    conservationText: "La conservazione cambia da prodotto a prodotto (alcuni si conservano a temperatura ambiente, altri in frigorifero). Dimmi il nome del prodotto e ti dico come conservarlo al meglio!",
    conservationSuggestionPrefix: "Come si conserva ",
    conservationSuggestionSuffix: "?",

    sizeText: "I formati variano da prodotto a prodotto. Dimmi quale prodotto ti interessa e ti dico i formati e i gusti disponibili.",
    sizeSuggestionPrefix: "Formati di ",

    discountTemplate: "Iscrivendoti alla newsletter ricevi subito un codice sconto del 10% sul primo ordine, da inserire nel carrello. Se ce l'hai già, il codice è {{CODE}}.",
    subscribeNewsletterLabel: "Iscriviti alla newsletter",

    shippingTemplate: "Spedizione gratuita sopra i {{THRESHOLD}} di spesa, altrimenti {{COST}}. Puoi vedere il totale aggiornato direttamente nel carrello.",

    priceText: "I prezzi sono indicati su ogni prodotto e nel carrello (li trovi anche sommati con spedizione e eventuale sconto). Dimmi un prodotto specifico se vuoi il suo prezzo.",

    orderText: "Per ordinare: scegli i prodotti nella sezione Prodotti, aggiungili al carrello (icona in alto a destra), poi clicca su \"Vai al pagamento\". Puoi pagare con WhatsApp, PayPal o carta (Nexi).",
    writeWhatsAppLabel: "Scrivici su WhatsApp",

    hoursIntro: "I nostri orari:",

    locationTemplate: "Ci trovi a {{ADDRESS}}.",
    goToContactsLabel: "Vai ai contatti",

    horecaText: "Realizziamo prodotti personalizzati per bar, hotel, ristoranti e attività Horeca. Raccontaci la tua idea nel modulo dedicato.",
    goToHorecaLabel: "Vai a MARÌ per Horeca",

    humanText: "Certo! Scrivici direttamente su WhatsApp, ti rispondiamo il prima possibile.",

    fallbackText: "Non sono sicura di aver capito bene! Posso aiutarti con prodotti, materie prime, formati, conservazione, spedizioni o ordini. Oppure scrivici direttamente su WhatsApp.",

    describeProduct: {
      ingredientPrefix: "Materia prima protagonista: ",
      sizesPrefix: "Formati: ",
      flavorsPrefix: "Gusti disponibili: ",
      pricePrefix: "Prezzo indicativo: ",
      priceUnknown: "Prezzo da confermare su WhatsApp.",
      conservationPrefix: "Conservazione: ",
    },

    describeIngredient: {
      foundInPrefix: "La trovi in: ",
      featuredInPrefix: "La trovi protagonista in: ",
    },
  },
};

export default it;
export type Dictionary = typeof it;
