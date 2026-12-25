/**
 * Références pro, tirées des projets réels d'Hiba (posts LinkedIn de décembre 2026
 * et avis Google). Ne rien ajouter qui n'ait pas eu lieu.
 */

export const PRO_REFERENCES = [
  {
    tag: "VOYAGE DE GROUPE · SUISSE",
    title: "Week-end rando pour 12 participantes",
    client: "Pour une coach sportive, son tout premier voyage de groupe",
    points: [
      "Hébergements contactés, négociés et réservés",
      "Programme et activités dans la région de Kandersteg",
      "Disponible pendant tout le séjour",
    ],
    article: "/blog/week-end-randonnee-suisse-groupe",
    quote: { text: "On ne se sent jamais abandonnée, et ça change tout.", author: "Mariama T., avis Google" },
    // Photos jointes par la cliente à son avis Google
    photos: [
      { src: "/images/references/suisse-lac-oeschinen.jpg", alt: "Lac d'Oeschinen au pied des montagnes, à Kandersteg en Suisse", caption: "Lac d'Oeschinen, photo de Mariama T.", w: 800, h: 600 },
      { src: "/images/references/suisse-vallee-kandersteg.jpg", alt: "Vue sur la vallée et le village de Kandersteg", caption: "Kandersteg", w: 800, h: 600 },
      { src: "/images/references/suisse-gorges-aar.jpg", alt: "Passerelle au-dessus de l'eau dans les gorges de l'Aar, à Meiringen", caption: "Gorges de l'Aar", w: 800, h: 600 },
      { src: "/images/references/suisse-funiculaire.jpg", alt: "Funiculaire rouge des chutes de Reichenbach, à Meiringen", caption: "Funiculaire", w: 800, h: 600 },
    ],
    document: { src: "/images/references/suisse-planning-groupe.jpg", alt: "Extrait du planning remis au groupe : journée au lac d'Oeschinen, heure par heure", caption: "Extrait du planning remis au groupe", w: 840, h: 540 },
  },
  {
    tag: "CSE · MARSEILLE → BRUXELLES",
    title: "Étude et préparation d'un voyage CSE pour 80 à 100 salariés",
    client: "Un projet d'une nuit à Bruxelles, au moment des marchés de Noël",
    points: [
      "Tarif aérien de groupe demandé pour 80, 90 et 100 participants",
      "Trois hôtels visités sur place, deux testés en y dormant",
      "Contrats d'hôtel relus : une clause qui rendait l'organisatrice garante des impayés du groupe a été retirée",
    ],
    photos: [
      { src: "/images/references/bruxelles-restaurant-verriere.jpg", alt: "Restaurant sous verrière d'un hôtel visité à Bruxelles", caption: "Restaurant d'un hôtel visité, pour le dîner de groupe", w: 800, h: 600 },
      { src: "/images/references/bruxelles-salle-reunion.jpg", alt: "Salle de réunion d'un hôtel visité à Bruxelles", caption: "Salle de réunion", w: 800, h: 600 },
      { src: "/images/references/bruxelles-chambre-testee.jpg", alt: "Chambre d'hôtel testée en y dormant à Bruxelles", caption: "Chambre testée", w: 800, h: 600 },
      { src: "/images/references/bruxelles-hall-hotel.jpg", alt: "Hall d'accueil d'un hôtel visité à Bruxelles", caption: "Hall d'accueil", w: 800, h: 600 },
    ],
  },
  {
    tag: "WORLD TRAVEL MARKET · LONDRES",
    title: "Acheteuse pour le compte de mes clients",
    client: "Une trentaine de professionnels rencontrés : réceptifs, hôtels, convention bureau",
    points: [
      "Chaque partenaire vérifié : registre officiel, assurance, fonds de garantie, avis clients",
      "Seule une poignée retenue avant de leur confier un groupe",
    ],
    photos: [
      { src: "/images/references/wtm-badge-acheteuse.jpg", alt: "Badge acheteuse de Hiba Trabelsi au World Travel Market de Londres", caption: "Badge acheteuse au WTM", w: 800, h: 600 },
      { src: "/images/references/wtm-allee-stands.jpg", alt: "Allée de stands d'offices de tourisme au World Travel Market", caption: "Rendez-vous sur les stands", w: 800, h: 600 },
    ],
  },
];

// Les engagements qui rassurent un acheteur pro (vrais pour chaque projet)
export const PRO_COMMITMENTS = [
  { t: "Rien ne transite par moi", d: "Je fais le lien entre vous et les prestataires : je négocie et je relis les petites lignes avant vous. Les contrats sont à votre nom et vous payez en direct." },
  { t: "Deux options, pas dix", d: "Je trie pour vous et je vous présente les meilleures options chiffrées sur la même base, avec celle que je choisirais à votre place." },
  { t: "Un accord écrit avant de commencer", d: "Le périmètre, le budget et qui décide sont posés par écrit dès le départ. C'est clair pour vous comme pour moi." },
];
