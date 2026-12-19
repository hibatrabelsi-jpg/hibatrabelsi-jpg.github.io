/**
 * Pages d'atterrissage SEO (une page = une recherche Google visée).
 * Source unique du contenu : le composant LandingPage.jsx ne fait que l'afficher.
 * Toute nouvelle page ajoutée ici doit aussi être ajoutée à public/sitemap.xml
 * (sinon elle n'est pas pré-rendue pour Google).
 *
 * Règle : ne rien promettre qui ne soit pas vrai (pas de chiffres, clients ou
 * labels inventés). Les prix viennent de formules.js.
 */

export const CALENDLY_URL = "https://calendly.com/hibatravelplanner/30min";

export const LANDING_PAGES = {
  "seminaire-entreprise": {
    slug: "seminaire-entreprise",
    devisType: "seminaire",
    audience: "pro",
    navLabel: "Séminaire d'entreprise",
    seo: {
      title: "Organisation de séminaire d'entreprise | Hiba Travel Planner",
      description:
        "Travel planner pour vos séminaires, retraites d'équipe et incentives, dans le Var, partout en France et à l'étranger. Conception du programme ou coordination complète, sur devis.",
      keywords:
        "organisation séminaire entreprise, séminaire Var, séminaire Toulon, incentive, retraite d'équipe, team building, voyage d'entreprise, MICE",
    },
    eyebrow: "ENTREPRISES · FRANCE ET ÉTRANGER",
    h1: ["Organisation de", "séminaire d'entreprise"],
    intro:
      "Séminaire de direction, retraite d'équipe, incentive ou voyage de récompense : je conçois et j'organise vos événements professionnels partout en France et à l'étranger. Vous fixez les objectifs, je m'occupe de la logistique.",
    benefits: {
      title: "Ce que je prends en charge",
      items: [
        { t: "Le bon lieu", d: "Recherche et sélection de lieux adaptés à votre groupe, votre budget et vos objectifs : salle de réunion, hébergement, cadre inspirant." },
        { t: "Le programme", d: "Un déroulé équilibré entre temps de travail, moments de cohésion et découverte de la destination." },
        { t: "La logistique", d: "Transports, hébergement, repas, activités : chaque étape est planifiée et coordonnée, avec un planning clair pour tout le monde." },
        { t: "Un seul interlocuteur", d: "Vous n'avez plus à relancer dix prestataires. Vous avez une personne qui suit votre projet du premier échange au retour." },
      ],
    },
    modes: {
      title: "Deux niveaux d'accompagnement",
      items: [
        { t: "Conception", d: "Je construis le programme complet, je sélectionne les lieux et les prestataires, et je vous remets un dossier prêt à réserver. Vous gardez la main sur les réservations." },
        { t: "Coordination complète", d: "Je négocie, je réserve et je coordonne les prestataires pour vous. Les contrats sont à votre nom et vous payez en direct : rien ne transite par moi. Vous validez les grandes étapes, je gère le reste." },
      ],
    },
    quote: {
      title: "Votre devis",
      intro: "Chaque séminaire est différent : le lieu, la saison, la taille du groupe et le programme changent tout. Je chiffre donc votre projet à vous.",
      items: [
        "Un premier échange pour comprendre votre projet et votre enveloppe.",
        "Une proposition chiffrée, adaptée à votre groupe.",
        "Mes honoraires indiqués clairement, à part, avant tout engagement.",
      ],
    },
    steps: {
      title: "Comment ça se passe",
      items: [
        { t: "On cadre le projet", d: "Vos objectifs, votre groupe, vos dates, votre budget, et qui décide. Tout est posé par écrit avant de commencer." },
        { t: "Je trie pour vous", d: "Je contacte et je compare les lieux et les prestataires. Vous recevez deux options chiffrées sur la même base, et ma recommandation." },
        { t: "Je vérifie et je négocie", d: "Visites sur place quand c'est possible, contrats relus, conditions d'annulation négociées avant que vous signiez." },
        { t: "Vous partez l'esprit libre", d: "Planning détaillé et infos pratiques pour les participants. Je reste joignable pendant l'événement." },
      ],
    },
    ideas: {
      title: "Où partir ?",
      intro: "Je suis basée dans le Var, près de Toulon : un terrain de jeu idéal entre mer et collines. J'organise aussi vos séminaires ailleurs en France et à l'étranger.",
      items: ["Toulon, Hyères et la presqu'île de Giens", "La Côte d'Azur et la Provence", "Les grandes villes de France", "Les capitales européennes", "Le Maroc, l'Espagne, l'Italie et au-delà"],
    },
    faq: [
      { q: "Quel budget prévoir pour un séminaire d'entreprise ?", a: "Tout dépend du nombre de participants, de la durée, de la destination, de la saison et du niveau de prestation. Après un premier échange, je vous envoie une proposition chiffrée pour votre groupe, avec mes honoraires indiqués à part, avant tout engagement." },
      { q: "Pour combien de personnes organisez-vous des séminaires ?", a: "Du petit groupe d'une dizaine de personnes aux projets de 100 participants. Parlons de votre groupe : je vous dirai honnêtement ce qui est réaliste pour vos dates." },
      { q: "Vous travaillez seule : que se passe-t-il en cas d'imprévu ?", a: "Vous avez une seule interlocutrice, qui connaît tout votre dossier. Les contrats sont à votre nom, et vous recevez le planning complet avec les contacts de chaque prestataire : rien ne repose uniquement sur moi." },
      { q: "Combien de temps à l'avance faut-il s'y prendre ?", a: "Le plus tôt possible, surtout en haute saison et pour les grands groupes, afin d'avoir le choix des lieux. Pour un petit groupe, quelques semaines peuvent suffire." },
      { q: "Organisez-vous des séminaires à l'étranger ?", a: "Oui. Je suis basée dans le Var mais j'organise des séminaires et voyages d'entreprise partout en France et à l'étranger." },
    ],
    cta: { title: "Parlons de votre prochain séminaire.", text: "Décrivez votre projet en deux minutes, ou réservez un appel de 30 minutes, sans engagement.", label: "DEMANDER UN DEVIS" },
    related: ["voyage-cse", "evjf-voyage-groupe"],
  },

  "voyage-cse": {
    slug: "voyage-cse",
    devisType: "cse",
    audience: "pro",
    navLabel: "Voyage CSE",
    seo: {
      title: "Voyage CSE sur mesure : séjours et sorties | Hiba Travel Planner",
      description:
        "Travel planner pour les CSE : week-ends, séjours et sorties pour les salariés, en France et à l'étranger. Conception du programme ou coordination complète, sur devis.",
      keywords:
        "voyage CSE, sortie CSE, séjour CSE, comité social et économique, voyage comité d'entreprise, voyage de groupe salariés",
    },
    eyebrow: "CSE · COMITÉS D'ENTREPRISE",
    h1: ["Voyages et sorties", "pour votre CSE"],
    intro:
      "Week-end, séjour ou sortie à la journée : j'aide les élus de CSE à proposer aux salariés un voyage qui plaît, sans y passer leurs soirées. Je m'adapte à votre budget et au nombre d'inscrits, en France comme à l'étranger.",
    benefits: {
      title: "Pourquoi déléguer votre voyage CSE",
      items: [
        { t: "Du temps pour les élus", d: "Vous avez déjà un mandat à mener. Je prends en charge les recherches, les comparaisons et l'organisation." },
        { t: "Un programme pour tous", d: "Un voyage pensé pour des profils variés : temps libre, activités au choix, rythme adapté." },
        { t: "Un budget maîtrisé", d: "Une proposition construite à partir de votre enveloppe, avec un devis clair à présenter en réunion." },
        { t: "Des infos claires pour les salariés", d: "Programme, horaires et informations pratiques réunis dans un document simple à diffuser." },
      ],
    },
    modes: {
      title: "Deux niveaux d'accompagnement",
      items: [
        { t: "Conception", d: "Je prépare le programme, les lieux et les prestataires. Le CSE réserve directement à partir de mon dossier." },
        { t: "Coordination complète", d: "Je négocie, je réserve et je coordonne les prestataires. C'est le CSE qui signe et qui paie en direct : rien ne transite par moi." },
      ],
    },
    steps: {
      title: "Comment ça se passe",
      items: [
        { t: "On cadre le projet", d: "Votre budget, le nombre de salariés envisagé, vos dates, et qui vote. Tout est posé par écrit avant de commencer." },
        { t: "Des options à soumettre", d: "Des destinations et programmes chiffrés sur la même base, faciles à présenter en réunion ou au vote." },
        { t: "Je vérifie et je négocie", d: "Hôtels visités quand c'est possible, tarifs de groupe, contrats relus : combien de chambres rendre sans frais, et jusqu'à quand." },
        { t: "Les salariés partent", d: "Programme et infos pratiques à diffuser. Je reste joignable pendant le séjour." },
      ],
    },
    ideas: {
      title: "Des idées de voyages CSE",
      intro: "Au départ du Var ou d'ailleurs, en France ou à l'étranger :",
      items: ["Un week-end au soleil en Provence ou sur la Côte d'Azur", "Une escapade dans une capitale européenne", "Un séjour nature, montagne ou bord de mer", "Une sortie à la journée avec activité", "Un voyage plus lointain pour une occasion spéciale"],
    },
    faq: [
      { q: "Quel budget pour un voyage CSE ?", a: "Je pars de votre enveloppe et du nombre d'inscrits pour construire une proposition réaliste. L'accompagnement est sur devis, après un premier échange." },
      { q: "Pouvez-vous proposer plusieurs destinations à soumettre au vote ?", a: "Oui, c'est même conseillé : je peux préparer plusieurs pistes pour que les élus ou les salariés choisissent." },
      { q: "Organisez-vous des sorties à la journée ?", a: "Oui, de la sortie à la journée au séjour de plusieurs nuits, en France comme à l'étranger." },
      { q: "Combien de temps à l'avance faut-il s'organiser ?", a: "Idéalement avant de voter le budget. Démarrer tôt laisse au CSE le temps de porter le dossier, et aux salariés le temps d'étaler leurs paiements : c'est souvent ce qui permet à chacun de dire oui." },
      { q: "Et si on ne connaît pas encore le nombre d'inscrits ?", a: "C'est le cas de presque tous les CSE. Je demande des prix pour plusieurs effectifs (par exemple 80, 90 et 100 personnes) et je négocie des contrats qui permettent de rendre des chambres sans frais." },
    ],
    cta: { title: "Préparons le prochain voyage de votre CSE.", text: "Décrivez votre projet en deux minutes, ou réservez un appel de 30 minutes pour cadrer le budget.", label: "DEMANDER UN DEVIS" },
    related: ["seminaire-entreprise", "evjf-voyage-groupe"],
  },

  "travel-planner": {
    slug: "travel-planner",
    audience: "particulier",
    navLabel: "Travel planner",
    seo: {
      title: "Travel planner en France : voyage sur mesure | Hiba Travel Planner",
      description:
        "Hiba, travel planner basée dans le Var : j'organise votre voyage sur mesure, du week-end au grand voyage. Formules dès 109 €, itinéraire, adresses et carnet de voyage.",
      keywords:
        "travel planner, travel planner France, organisatrice de voyage, voyage sur mesure, organisation voyage, préparer son voyage, carnet de voyage",
    },
    eyebrow: "PARTICULIERS",
    h1: ["Votre travel planner", "pour un voyage sur mesure"],
    intro:
      "Un travel planner, c'est la personne qui prépare votre voyage à votre place : itinéraire, transports, hébergements, activités et bonnes adresses. Vous gagnez des heures de recherche et vous partez l'esprit léger. Je suis basée dans le Var et j'organise des voyages partout dans le monde.",
    benefits: {
      title: "Ce que fait une travel planner pour vous",
      items: [
        { t: "Un itinéraire pensé pour vous", d: "Votre rythme, vos envies, votre budget : rien n'est copié-collé d'un voyage à l'autre." },
        { t: "Des heures gagnées", d: "Plus besoin de comparer cinquante onglets. Je fais les recherches et je vous présente le meilleur." },
        { t: "Des adresses sûres", d: "Hébergements, restaurants et activités sélectionnés, avec des pépites locales." },
        { t: "Un carnet de voyage", d: "Selon la formule, toutes les infos de votre séjour réunies dans un carnet digital et une carte interactive." },
      ],
    },
    formules: {
      title: "Les formules",
      ids: ["guide-essentiel", "evasion-express", "sejour-serenite", "grand-voyageur", "sur-mesure"],
    },
    steps: {
      title: "Comment ça se passe",
      items: [
        { t: "Vous choisissez une formule", d: "Selon la durée et l'ampleur de votre voyage." },
        { t: "On échange sur vos envies", d: "Destination, dates, budget, rythme, ce que vous aimez et ce que vous voulez éviter." },
        { t: "Je prépare votre voyage", d: "Itinéraire, réservations ou recommandations, adresses et conseils." },
        { t: "Vous partez", d: "Avec un voyage prêt, et quelqu'un à contacter en cas de besoin." },
      ],
    },
    faq: [
      { q: "Qu'est-ce qu'un travel planner ?", a: "Un travel planner (ou organisatrice de voyage) prépare votre voyage sur mesure : itinéraire, transports, hébergements, activités et adresses. C'est différent d'une agence qui vend des circuits tout faits : ici, tout part de vos envies." },
      { q: "Combien coûte un travel planner ?", a: "Mes formules commencent à 109 € (Guide Essentiel) et vont jusqu'au Grand Voyageur à 339 €. Pour les projets plus complexes, la formule Sur Mesure est sur devis." },
      { q: "Faut-il habiter dans le Var ?", a: "Non. Je suis basée dans le Var mais tout se fait à distance : je travaille avec des voyageurs partout en France." },
      { q: "Pour quelles destinations ?", a: "Partout : week-end en France, city trip en Europe, road trip ou grand voyage à l'autre bout du monde." },
    ],
    cta: { title: "Envie de partir ?", text: "Choisissez votre formule, ou écrivez-moi pour en parler.", label: "ME CONTACTER" },
    related: ["evjf-voyage-groupe", "seminaire-entreprise"],
  },

  "evjf-voyage-groupe": {
    slug: "evjf-voyage-groupe",
    devisType: "groupe",
    audience: "particulier",
    navLabel: "EVJF & voyages de groupe",
    seo: {
      title: "Organiser un EVJF ou un voyage entre amis | Hiba Travel Planner",
      description:
        "EVJF, EVJG, anniversaire ou voyage entre amis : je m'occupe de l'organisation, du programme et de la logistique du groupe, en France et à l'étranger. Sur devis.",
      keywords:
        "organiser EVJF, organisation EVJF, EVJG, voyage entre amis, voyage de groupe, week-end entre amis, anniversaire voyage",
    },
    eyebrow: "GROUPES · EVJF · EVJG",
    h1: ["EVJF, EVJG et", "voyages entre amis"],
    intro:
      "Organiser un week-end à plusieurs, c'est vite des dizaines de messages, des agendas impossibles et une personne qui fait tout. Confiez-moi l'organisation : vous profitez du moment avec les autres, et la future mariée ou le futur marié a droit à une vraie surprise.",
    benefits: {
      title: "Ce que je prends en charge",
      items: [
        { t: "La destination", d: "Des idées qui collent au groupe et au budget de chacun, en France ou à l'étranger." },
        { t: "Le programme", d: "Activités, temps forts et moments calmes, avec la surprise bien gardée." },
        { t: "La logistique de groupe", d: "Hébergement pour tous, transports, réservations : tout est coordonné." },
        { t: "Un récap clair", d: "Un programme simple à partager au groupe, avec horaires et infos pratiques." },
      ],
    },
    formules: {
      title: "La formule adaptée",
      ids: ["sur-mesure", "evasion-express"],
    },
    ideas: {
      title: "Des idées pour votre groupe",
      intro: "Quelques pistes, à adapter à vos envies :",
      items: ["Un week-end au soleil sur la Côte d'Azur", "Une escapade dans une capitale européenne", "Une journée bien-être ou spa", "Un atelier cuisine, une balade en bateau ou une activité sportive", "Un dîner dans un lieu avec vue"],
    },
    steps: {
      title: "Comment ça se passe",
      items: [
        { t: "Un premier échange", d: "Le groupe, les dates, le budget par personne et les envies." },
        { t: "Une proposition", d: "Destination, programme et devis." },
        { t: "L'organisation", d: "Réservations et programme à partager au groupe." },
        { t: "Le grand jour", d: "Vous profitez, je reste joignable." },
      ],
    },
    faq: [
      { q: "Combien coûte l'organisation d'un EVJF ?", a: "L'organisation d'un EVJF, d'un EVJG ou d'un voyage de groupe passe par la formule Sur Mesure, sur devis après un premier échange gratuit." },
      { q: "Pour combien de personnes ?", a: "Du petit groupe d'amis à un groupe plus large. Dites-moi combien vous êtes et je vous proposerai des options adaptées." },
      { q: "Peut-on garder la surprise pour la future mariée ?", a: "Bien sûr. J'échange avec l'organisatrice ou l'organisateur, et le programme reste secret jusqu'au jour J." },
      { q: "En France ou à l'étranger ?", a: "Les deux. Je suis basée dans le Var et j'organise des voyages de groupe partout en France et à l'étranger." },
    ],
    cta: { title: "On organise votre week-end ?", text: "Décrivez votre groupe en deux minutes : la consultation pour la formule Sur Mesure est gratuite.", label: "DEMANDER UN DEVIS" },
    related: ["travel-planner", "voyage-cse"],
  },
};
