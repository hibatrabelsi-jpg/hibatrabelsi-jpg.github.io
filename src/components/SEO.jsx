import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

// Retire les balises en double dans le <head> : index.html et le HTML pré-généré
// contiennent déjà des balises, et React ajoute celles de la page à la fin.
// On garde la dernière occurrence de chaque meta / canonical, et le premier <title>.
function dedupeHead() {
  const head = document.head;
  const keyOf = (el) =>
    el.getAttribute("name") ? `name:${el.getAttribute("name")}`
    : el.getAttribute("property") ? `property:${el.getAttribute("property")}`
    : el.getAttribute("rel") === "canonical" ? "canonical" : null;
  const seen = new Set();
  [...head.querySelectorAll("meta, link[rel=canonical]")].reverse().forEach((el) => {
    const k = keyOf(el);
    if (!k) return;
    if (seen.has(k)) el.remove();
    else seen.add(k);
  });
  [...head.querySelectorAll("title")].slice(1).forEach((t) => t.remove());
}

export default function SEO({
  title = "Hiba Travel Planner — L'Évasion Redéfinie",
  description = "Organisation de voyages sur mesure pour particuliers et entreprises. Hiba planifie vos rêves de voyage : séjours sérénité, week-ends express, grands voyages ou projets sur mesure.",
  keywords = "voyage sur mesure, organisation voyage, travel planner, séjour vacances, weekend trip",
  image = "/og-image.jpg",
  url = "https://hibatravelplanner.com",
  type = "website"
}) {
  // Les réseaux sociaux exigent une URL d'image absolue
  const imageUrl = image.startsWith("http") ? image : `https://hibatravelplanner.com${image}`;

  useEffect(() => {
    dedupeHead();
  }, [title, description, url]);

  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hiba Travel Planner",
    "url": "https://hibatravelplanner.com",
    "logo": "https://hibatravelplanner.com/favicon-512.png",
    "description": "Organisation de voyages sur mesure pour particuliers et entreprises",
    "telephone": "+33647597144",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Le Pradet",
      "addressCountry": "FR",
      "addressRegion": "Provence-Alpes-Côte d'Azur"
    },
    "areaServed": "Worldwide",
    "priceRange": "€€",
    "sameAs": [
      "https://www.google.com/maps/place/Le+Pradet",
      "https://www.instagram.com/hibatravel" // À adapter si tu as Insta
    ]
  };

  const schemaProduct = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": title,
    "description": description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Hiba Travel Planner"
    },
    "areaServed": "Worldwide",
    "availableLanguage": ["fr", "en"]
  };

  return (
    <Helmet>
      {/* Titre et Meta de base */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph (Facebook, LinkedIn, etc.) */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Hiba Travel Planner" />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrganization)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(schemaProduct)}
      </script>
    </Helmet>
  );
}
