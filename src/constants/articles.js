/**
 * Articles du blog. Source unique du contenu : Article.jsx ne fait que l'afficher.
 * Tout nouvel article doit aussi être ajouté à public/sitemap.xml (sinon il n'est pas pré-rendu).
 *
 * But : attirer des prospects. On parle de ce qui pèse au lecteur et de ce qu'Hiba prend en charge,
 * jamais de conseils pour organiser sans elle.
 * Règle : uniquement des faits présents dans les dossiers d'Hiba. Pas de budget client,
 * pas de nom de participant. L'avis client vient de reviews.js, jamais raccourci.
 */
export const ARTICLES = [
  {
    slug: "week-end-randonnee-suisse-groupe",
    title: ["Vous portez le projet.", "Je porte la charge mentale."],
    short: "Week-end de groupe en Suisse",
    seo: {
      title: "Organiser un voyage de groupe sans la charge mentale",
      description: "Vous lancez un voyage de groupe et l'organisation vous prend tout votre temps ? Voici ce que j'ai enlevé à une coach pour son premier week-end, à 12 en Suisse.",
      keywords: "organiser un week-end de groupe, organisation voyage de groupe, week-end randonnée Suisse groupe, Kandersteg, travel planner groupe",
    },
    date: "2026-12-25",
    cover: { src: "/images/references/suisse-lac-oeschinen.jpg", alt: "Lac d'Oeschinen au pied des montagnes, à Kandersteg en Suisse", caption: "Le lac d'Oeschinen, photo de Mariama T.", w: 800, h: 600 },
    intro: [
      "Dans un voyage de groupe, il y a toujours une personne qui n'en profite pas.\nCelle qui l'a organisé.",
      "Ce voyage, c'était votre idée. Un beau projet, celui qui devait faire grandir votre activité ou souder votre équipe. Sauf que depuis des semaines, il tourne dans votre tête du matin au soir. L'hôtel qui n'a pas répondu. Le prix que vous n'osez pas annoncer. Et cette petite voix : et si j'avais oublié quelque chose ?",
      "Pendant ce temps, ce que vous faites mieux que personne, votre vrai métier, passe après.",
      "Ça s'appelle la charge mentale. Et c'est elle que je vous enlève.",
    ],
    sections: [
      {
        h: "Mariama est coach sportive. Pas organisatrice de voyages.",
        p: [
          "En octobre, elle emmenait 12 participantes randonner en Suisse. Son tout premier voyage de groupe, et à l'étranger.",
          "Son talent, c'est de faire avancer les gens. Pas de passer ses soirées sur des sites de réservation en anglais, de négocier avec des hôtels ou de se demander à quel prix vendre son week-end sans y perdre.",
          "Et la pression était réelle : ces femmes allaient payer en lui faisant confiance. Si quelque chose coinçait, c'est vers elle que tout le monde se tournerait.",
          "Elle a déposé tout ça chez moi.",
        ],
      },
      {
        h: "Ce que je lui ai enlevé",
        list: [
          { t: "Chercher.", d: "Onze établissements contactés ou vérifiés, pour trouver le dortoir qu'elle voulait, au village, d'où partir à pied pour sa randonnée." },
          { t: "Parler anglais et négocier.", d: "Les échanges avec les établissements, les tarifs pour le groupe, les réservations : c'était moi." },
          { t: "Hésiter.", d: "Je lui ai présenté peu de choix, déjà triés, avec mon avis. Elle décidait vite, et elle passait à autre chose." },
          { t: "Fixer son prix à l'aveugle.", d: "On a posé les chiffres ensemble, pour que son week-end soit rentable." },
          { t: "Tout garder en tête.", d: "Les trajets, la météo, les visites, les repas : tout était écrit, heure par heure." },
        ],
        document: { src: "/images/references/suisse-planning-groupe.jpg", alt: "Extrait du planning remis au groupe : journée au lac d'Oeschinen, heure par heure", caption: "Extrait du planning remis au groupe", w: 840, h: 540 },
      },
      {
        h: "Ce que je lui ai apporté en plus",
        photo: { src: "/images/references/suisse-gorges-aar.jpg", alt: "Passerelle au-dessus de l'eau dans les gorges de l'Aar, à Meiringen", caption: "Les gorges de l'Aar, ajoutées au programme du dimanche", w: 800, h: 600 },
        p: [
          "Au départ, elle avait une randonnée : le lac d'Oeschinen. Je voulais que ses participantes repartent avec un week-end mémorable. Après l'effort, le réconfort.",
          "Je lui ai fait trois propositions pour le dimanche. Elle a choisi ma préférée : les gorges de l'Aar, puis le funiculaire des chutes de Reichenbach.",
        ],
      },
      {
        h: "Et elle, pendant ce temps ?",
        p: [
          "Elle s'est consacrée à ce qu'elle seule pouvait faire : parler de son week-end, remplir ses places, répondre à ses participantes. Et le jour J, marcher avec elles.",
          "C'est ça, déléguer un voyage de groupe. Vous gardez le projet, votre énergie et vos soirées. Je m'occupe du reste, et je reste joignable pendant tout le séjour.",
        ],
      },
    ],
    review: "Mariama T.",
    cta: {
      title: "Vous avez un groupe à emmener ?",
      text: "Une idée, un nombre de personnes ou juste une date : ça suffit pour commencer. Je m'occupe du reste.",
      label: "DEMANDER UN DEVIS",
      to: "/devis",
    },
    related: ["evjf-voyage-groupe", "voyage-cse", "seminaire-entreprise"],
  },
  {
    slug: "evjf-new-york",
    title: ["New York est réservé.", "Il reste tout à organiser."],
    short: "EVJF à New York",
    seo: {
      title: "Organiser un EVJF à New York sans tout porter seule",
      description: "Les billets et l'hôtel sont pris, et il reste tout à organiser ? Limousine, Harlem, adresses, budget : voici ce que j'ai pris en charge pour un EVJF à New York.",
      keywords: "organiser un EVJF à New York, EVJF New York, organisation EVJF à l'étranger, programme EVJF New York, travel planner EVJF",
    },
    date: "2026-12-25",
    cover: { src: "/images/references/new-york-statue-liberte.jpg", alt: "La statue de la Liberté au coucher du soleil, à New York", caption: "La statue de la Liberté, photo de Juliette R.", w: 1200, h: 900 },
    intro: [
      "Les billets sont pris. L'hôtel aussi.\nEt tout le monde vous demande :\non fait quoi ?",
      "Vous avez dit oui parce que vous l'aimez, cette future mariée. Vous vouliez voir grand. Alors vous avez ouvert un onglet, puis dix, puis trente. Les visites, les soirées, les prix en dollars. Et le groupe WhatsApp où chacune a son avis, mais où c'est toujours vous qui cherchez.",
      "Le plus lourd, ce n'est même pas le temps que ça prend. C'est la peur de la décevoir. Un EVJF, ça ne se refait pas.",
      "Cette pression-là, c'est mon métier de la porter.",
    ],
    sections: [
      {
        h: "Une semaine à New York, et mille envies",
        photo: { src: "/images/references/new-york-central-park.jpg", alt: "Vue sur Central Park et les gratte-ciel de Manhattan au coucher du soleil", caption: "Central Park vu d'en haut, photo de Juliette R.", w: 1200, h: 936 },
        p: [
          "En juillet 2025, Juliette et son groupe s'envolaient pour un EVJF à New York. Leurs vols et leur hôtel étaient réservés. Pour tout le reste, elles ont fait appel à moi.",
          "Elles rêvaient d'une limousine, de gospel à Harlem, de belles adresses, de rooftops pour la vue, et de moments qui sortent de l'ordinaire. Avec un budget à respecter.",
          "Mon rôle : transformer toutes ces envies en une semaine où elles n'auraient plus qu'à profiter.",
        ],
      },
      {
        h: "Ce qui pouvait peser, et ce que j'ai réglé",
        list: [
          { t: "Le budget.", d: "À New York, chaque activité se paie, et l'addition monte vite. Je leur ai trouvé un pass qui regroupait la plupart de leurs envies et leur faisait faire des économies." },
          { t: "Les journées.", d: "Une semaine, c'est court pour une ville pareille. Je leur ai préparé un programme, jour après jour, pour voir les incontournables sans se demander chaque matin par où commencer." },
          { t: "Le grand moment.", d: "Pour un EVJF, il en faut un dont on reparle encore au mariage. Elles voulaient une limousine dans New York : elles l'ont eue." },
          { t: "La langue.", d: "Pour vivre Harlem et son gospel sans rien perdre, je leur ai réservé une visite en français, dès le lendemain de leur arrivée." },
          { t: "Les « on va où ? ».", d: "Restaurants, brunchs, cafés, rooftops : tout était dans leur carnet, classé par quartier. Où qu'elles soient, elles avaient une adresse." },
        ],
        document: { src: "/images/references/new-york-carnet.jpg", alt: "Couverture du carnet de voyage New York : avenue bordée d'immeubles et taxis jaunes", caption: "La couverture du carnet de voyage remis au groupe", w: 1100, h: 910 },
      },
      {
        h: "Des souvenirs, pas seulement des visites",
        photo: { src: "/images/references/new-york-pont-brooklyn.jpg", alt: "Le pont de Brooklyn illuminé la nuit devant les gratte-ciel de Manhattan", caption: "Le pont de Brooklyn, photo de Juliette R.", w: 1200, h: 900 },
        p: [
          "Le pont de Brooklyn avec les gratte-ciel derrière. Le coucher de soleil sur Manhattan. Un dîner festif, un autre avec du jazz en direct. Dans leur carnet, j'ai mis des moments à vivre ensemble, autour de la mariée.",
          "Et pour en garder une trace, je leur ai conseillé une photographe francophone et les plus beaux endroits où poser.",
        ],
      },
      {
        h: "Et vous, dans tout ça ?",
        p: [
          "Quand je porte l'organisation, vous n'êtes plus celle qui vérifie l'heure pendant que les autres rient. Vous êtes avec la mariée.",
          "Et si une question se pose une fois là-bas, vous m'écrivez. Même à New York.",
        ],
      },
    ],
    review: "Juliette R.",
    cta: {
      title: "Vous organisez pour la mariée ?",
      text: "Même si les billets sont déjà pris, je peux prendre la suite. Dites-moi où vous partez, quand, et combien vous êtes.",
      label: "DEMANDER UN DEVIS",
      to: "/devis",
    },
    related: ["evjf-voyage-groupe", "travel-planner"],
  },
];