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
];