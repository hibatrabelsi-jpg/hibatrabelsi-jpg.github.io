import { Link } from "react-router-dom";
import SEO from "./SEO";
import { LANDING_PAGES } from "../constants/landingPages";
import { REVIEWS } from "../constants/reviews";
import { TEXT_ON_VIDEO } from "../constants/theme";
import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";

// Article de blog : tout le contenu vient de constants/articles.js
const SITE = "https://hibatravelplanner.com";
const BEIGE = "#f6decd";
const h2Style = { fontFamily: "var(--plume)", fontSize: "clamp(2.7rem, 8vw, 3.8rem)", fontWeight: 700, lineHeight: 0.95, textWrap: "balance", color: BEIGE, margin: "0 0 18px" };
const pStyle = { fontSize: "17px", fontWeight: 500, lineHeight: 1.8, margin: "0 0 18px" };

const HOOK = { ...h2Style, fontSize: "clamp(2.9rem, 9vw, 4.4rem)", margin: "0 0 28px" };

function Photo({ photo, eager = false }) {
  return (
    <figure style={{ margin: "0 0 24px" }}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading={eager ? "eager" : "lazy"} decoding="async" style={{ width: "100%", height: "auto", display: "block", borderRadius: "20px" }} />
      <figcaption style={{ fontSize: "13px", opacity: 0.75, marginTop: "8px" }}>{photo.caption}</figcaption>
    </figure>
  );
}

export default function Article({ article }) {
  const { trackEvent } = useAnalytics();
  const url = `${SITE}/blog/${article.slug}`;
  const review = REVIEWS.find((r) => r.name === article.review);
  const date = new Date(`${article.date}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title.join(" "),
      description: article.seo.description,
      image: `${SITE}${article.cover.src}`,
      datePublished: article.date,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: "Hiba Trabelsi", url: SITE },
      publisher: { "@type": "Organization", name: "Hiba Travel Planner", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: article.short, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO {...article.seo} image={article.cover.src} url={url} type="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      {/* lining-nums : sans lui, les chiffres de Raleway montent et descendent */}
      <div style={{ color: "white", fontFamily: "var(--texte)", fontVariantNumeric: "lining-nums", padding: "clamp(40px, 8vh, 100px) 20px 0", maxWidth: "800px", margin: "0 auto" }}>
        <nav aria-label="Fil d'Ariane" style={{ marginBottom: "40px", fontSize: "13px", letterSpacing: "2px", fontWeight: 600, ...TEXT_ON_VIDEO }}>
          <Link to="/" style={{ color: BEIGE, textDecoration: "none" }}>← ACCUEIL</Link>
        </nav>

        <article>
          <header style={{ marginBottom: "40px", ...TEXT_ON_VIDEO }}>
            <h1 style={{ fontFamily: "var(--plume)", fontSize: "clamp(3.7rem, 11vw, 6.3rem)", lineHeight: 0.85, fontWeight: 700, textWrap: "balance" }}>
              {article.title[0]} <span style={{ display: "block", marginTop: "10px", color: BEIGE }}>{article.title[1]}</span>
            </h1>
            <p style={{ fontSize: "15px", fontWeight: 600, marginTop: "30px" }}>Par Hiba · <time dateTime={article.date}>{date}</time></p>
          </header>

          {/* Fond sombre continu : un texte long doit rester lisible sur la vidéo */}
          <div style={{ background: "rgba(16, 9, 5, 0.82)", border: "1px solid rgba(255, 255, 255, 0.15)", borderRadius: "30px", padding: "clamp(22px, 5vw, 50px)" }}>
            {/* L'accroche passe avant la photo : ce sont les premières lignes qui retiennent */}
            {article.intro.map((t, i) => (
              <p key={t} style={{ ...pStyle, fontSize: "clamp(18px, 2.4vw, 20px)", ...(i ? {} : HOOK), whiteSpace: "pre-line" }}>{t}</p>
            ))}
            <div style={{ marginTop: "36px" }}><Photo photo={article.cover} /></div>

            {article.sections.map((s) => (
              <section key={s.h} style={{ marginTop: "48px" }}>
                <h2 style={h2Style}>{s.h}</h2>
                {s.photo && <Photo photo={s.photo} />}
                {s.p?.map((t) => <p key={t} style={pStyle}>{t}</p>)}
                {s.list && (
                  <ul style={{ paddingLeft: "20px", margin: 0 }}>
                    {s.list.map((it) => <li key={it.t} style={pStyle}><strong>{it.t}</strong> {it.d}</li>)}
                  </ul>
                )}
                {s.document && <Photo photo={s.document} />}
              </section>
            ))}

            {review && (
              <section style={{ marginTop: "48px" }}>
                <h2 style={h2Style}>Ce qu'en dit {review.name.split(" ")[0]}</h2>
                <blockquote style={{ ...pStyle, whiteSpace: "pre-line" }}>{`«\u00a0${review.text.replace(/ ([!?])/g, "\u00a0$1")}\u00a0»`}</blockquote>
                <p style={{ fontSize: "14px", opacity: 0.8 }}>{review.name} · {review.source}</p>
              </section>
            )}
          </div>
        </article>

        <aside style={{ textAlign: "center", padding: "60px 0 40px", ...TEXT_ON_VIDEO }}>
          <h2 style={{ ...h2Style, color: "white", fontSize: "clamp(3.2rem, 10vw, 5rem)" }}>{article.cta.title}</h2>
          <p style={{ ...pStyle, marginBottom: "30px" }}>{article.cta.text}</p>
          <Link to={article.cta.to} onClick={() => trackEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, { page: `blog/${article.slug}`, cta: "devis" })} style={{ display: "inline-block", background: BEIGE, color: "#3b2a1e", padding: "18px 40px", borderRadius: "50px", fontWeight: 800, fontSize: "13px", letterSpacing: "2px", textDecoration: "none", textShadow: "none" }}>
            {article.cta.label}
          </Link>
          <p style={{ marginTop: "40px", fontSize: "14px" }}>
            Voir aussi : {article.related.map((r, i) => (
              <span key={r}>{i > 0 && " · "}<Link to={`/${r}`} style={{ color: BEIGE }}>{LANDING_PAGES[r].navLabel}</Link></span>
            ))}
          </p>
        </aside>
      </div>
    </>
  );
}
