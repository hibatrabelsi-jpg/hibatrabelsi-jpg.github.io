import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import ProReferences from "./ProReferences";
import Testimonials from "./Testimonials";
import { FORMULES } from "../constants/formules";
import { TEXT_ON_VIDEO } from "../constants/theme";
import { LANDING_PAGES, CALENDLY_URL } from "../constants/landingPages";
import { ARTICLES } from "../constants/articles";
import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

// Page d'atterrissage SEO générique : tout le contenu vient de constants/landingPages.js
const SITE = "https://hibatravelplanner.com";
const BEIGE = "#f6decd";
const shadow = TEXT_ON_VIDEO;

const glass = {
  background: "linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.4) 100%)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  borderRadius: "30px",
  padding: "clamp(25px, 5vw, 40px)",
  boxSizing: "border-box",
};

const h2Style = { fontFamily: "var(--serif)", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", fontWeight: 300, marginBottom: "30px", ...shadow };
const h3Style = { fontFamily: "var(--serif)", fontSize: "22px", color: BEIGE, fontWeight: 300, marginBottom: "12px" };
const pStyle = { fontSize: "16px", lineHeight: 1.7, opacity: 0.92, fontWeight: 300 };
const grid = (min) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: "20px" });
const sectionStyle = { marginBottom: "80px" };

function Reveal({ children, ...rest }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div {...rest}>{children}</div>;
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} {...rest}>
      {children}
    </motion.div>
  );
}

function Cards({ items, min = 240 }) {
  return (
    <div style={grid(min)}>
      {items.map((item) => (
        <div key={item.t} style={glass}>
          <h3 style={h3Style}>{item.t}</h3>
          <p style={pStyle}>{item.d}</p>
        </div>
      ))}
    </div>
  );
}

export default function LandingPage({ slug }) {
  const page = LANDING_PAGES[slug];
  const { trackEvent } = useAnalytics();
  const url = `${SITE}/${page.slug}`;
  const isPro = page.audience === "pro";

  const onCta = (cta) => () =>
    trackEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, { page: page.slug, cta });

  const onCalendly = (e) => {
    onCta("calendly")();
    if (window.Calendly) {
      e.preventDefault();
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    }
  };

  const btn = { display: "inline-block", background: BEIGE, color: "#3b2a1e", padding: "18px 40px", borderRadius: "50px", fontWeight: 800, fontSize: "13px", letterSpacing: "2px", textDecoration: "none", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" };
  const btnGhost = { ...btn, background: "rgba(0,0,0,0.3)", color: BEIGE, border: `1px solid ${BEIGE}`, boxShadow: "none" };

  // Bouton principal : devis pour les projets de groupe, contact sinon ; appel Calendly en second pour les pros
  const renderCtas = (center = false) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: center ? "center" : "flex-start" }}>
      {page.devisType ? (
        <Link to={`/devis?type=${page.devisType}`} onClick={onCta("devis")} style={btn}>{page.cta.label}</Link>
      ) : (
        <Link to="/#contact" onClick={onCta("contact")} style={btn}>{page.cta.label}</Link>
      )}
      {isPro && (
        <a href={CALENDLY_URL} onClick={onCalendly} target="_blank" rel="noopener noreferrer" style={btnGhost}>RÉSERVER UN APPEL</a>
      )}
    </div>
  );

  // Données structurées : service, FAQ et fil d'Ariane
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.seo.title.split(" | ")[0],
      description: page.seo.description,
      url,
      areaServed: ["FR", "Worldwide"],
      provider: { "@type": "LocalBusiness", name: "Hiba Travel Planner", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: page.navLabel, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO title={page.seo.title} description={page.seo.description} keywords={page.seo.keywords} url={url} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      <div style={{ minHeight: "100vh", color: "white", padding: "clamp(40px, 8vh, 100px) 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: "100%", maxWidth: "1100px" }}>
          <nav aria-label="Fil d'Ariane" style={{ marginBottom: "40px", fontSize: "13px", letterSpacing: "2px", fontWeight: 600, ...shadow }}>
            <Link to="/" style={{ color: BEIGE, textDecoration: "none" }}>← ACCUEIL</Link>
            <span style={{ opacity: 0.7 }}> / {page.navLabel.toUpperCase()}</span>
          </nav>

          {/* En-tête */}
          <header style={{ marginBottom: "50px" }}>
            <span style={{ color: BEIGE, letterSpacing: "4px", fontSize: "13px", fontWeight: "bold", display: "block", marginBottom: "15px", ...shadow }}>{page.eyebrow}</span>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.4rem, 7vw, 4.6rem)", lineHeight: 1.1, fontWeight: 300, ...shadow }}>
              {page.h1[0]} <br />
              <span style={{ fontStyle: "italic", color: BEIGE }}>{page.h1[1]}</span>
            </h1>
          </header>

          <section style={{ ...sectionStyle, maxWidth: "900px" }}>
            <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(19px, 2.4vw, 24px)", lineHeight: 1.6, fontWeight: 300, ...shadow }}>{page.intro}</p>
            <div style={{ marginTop: "30px" }}>{renderCtas()}</div>
          </section>

          <Reveal style={sectionStyle}>
            <section aria-labelledby="benefits-title">
              <h2 id="benefits-title" style={h2Style}>{page.benefits.title}</h2>
              <Cards items={page.benefits.items} />
            </section>
          </Reveal>

          {isPro ? <ProReferences /> : <Testimonials />}

          {page.modes && (
            <Reveal style={sectionStyle}>
              <section aria-labelledby="modes-title">
                <h2 id="modes-title" style={h2Style}>{page.modes.title}</h2>
                <Cards items={page.modes.items} min={300} />
              </section>
            </Reveal>
          )}

          {page.quote && (
            <Reveal style={sectionStyle}>
              <section aria-labelledby="quote-title" style={glass}>
                <h2 id="quote-title" style={{ ...h2Style, marginBottom: "15px" }}>{page.quote.title}</h2>
                <p style={{ ...pStyle, marginBottom: "20px" }}>{page.quote.intro}</p>
                <ol style={{ ...pStyle, paddingLeft: "22px", display: "grid", gap: "8px", marginBottom: "28px", listStyle: "decimal" }}>
                  {page.quote.items.map((it) => <li key={it}>{it}</li>)}
                </ol>
                <Link to={`/devis?type=${page.devisType}`} onClick={onCta("devis_section")} style={btn}>{page.cta.label}</Link>
              </section>
            </Reveal>
          )}

          {page.formules && (
            <Reveal style={sectionStyle}>
              <section aria-labelledby="formules-title">
                <h2 id="formules-title" style={h2Style}>{page.formules.title}</h2>
                <div style={grid(190)}>
                  {page.formules.ids.map((id) => {
                    const f = FORMULES[id];
                    const prix = Number.isNaN(Number(f.prix)) ? f.prix : `${f.prix} €`;
                    return (
                      <Link key={id} to={`/formule/${id}`} style={{ ...glass, textDecoration: "none", color: "white", display: "block" }}>
                        <h3 style={h3Style}>{f.titre}</h3>
                        <p style={{ fontSize: "22px", fontFamily: "var(--serif)", marginBottom: "8px" }}>{prix}</p>
                        <p style={{ ...pStyle, fontSize: "14px" }}>{f.description}</p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            </Reveal>
          )}

          <Reveal style={sectionStyle}>
            <section aria-labelledby="steps-title">
              <h2 id="steps-title" style={h2Style}>{page.steps.title}</h2>
              <ol style={{ ...grid(220), listStyle: "none", padding: 0 }}>
                {page.steps.items.map((s, i) => (
                  <li key={s.t} style={glass}>
                    <span style={{ fontFamily: "var(--serif)", fontSize: "34px", color: BEIGE, opacity: 0.8 }}>{i + 1}</span>
                    <h3 style={{ ...h3Style, color: "white", marginTop: "6px" }}>{s.t}</h3>
                    <p style={pStyle}>{s.d}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {page.ideas && (
            <Reveal style={sectionStyle}>
              <section aria-labelledby="ideas-title" style={{ ...glass, background: "rgba(0,0,0,0.5)" }}>
                <h2 id="ideas-title" style={{ ...h2Style, marginBottom: "15px" }}>{page.ideas.title}</h2>
                <p style={{ ...pStyle, marginBottom: "20px" }}>{page.ideas.intro}</p>
                <ul style={{ ...pStyle, paddingLeft: "22px", display: "grid", gap: "8px" }}>
                  {page.ideas.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </section>
            </Reveal>
          )}

          <Reveal style={sectionStyle}>
            <section aria-labelledby="faq-title">
              <h2 id="faq-title" style={h2Style}>Questions fréquentes</h2>
              <div style={{ display: "grid", gap: "12px" }}>
                {page.faq.map((f) => (
                  <details key={f.q} style={{ ...glass, padding: "22px 28px", borderRadius: "22px" }}>
                    <summary style={{ cursor: "pointer", fontSize: "17px", fontWeight: 500, color: BEIGE }}>{f.q}</summary>
                    <p style={{ ...pStyle, marginTop: "12px" }}>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Appel à l'action */}
          <div style={{ ...glass, background: "rgba(0, 0, 0, 0.7)", padding: "clamp(45px, 9vw, 70px) 30px", textAlign: "center", border: "1px solid rgba(246, 222, 205, 0.3)", marginBottom: "60px" }}>
            <h2 style={{ ...h2Style, marginBottom: "15px" }}>{page.cta.title}</h2>
            <p style={{ ...pStyle, fontSize: "18px", marginBottom: "35px" }}>{page.cta.text}</p>
            {renderCtas(true)}
          </div>

          {/* Liens vers les pages proches (maillage interne) */}
          <nav aria-label="Voir aussi" style={{ textAlign: "center", fontSize: "14px", ...shadow }}>
            <span style={{ opacity: 0.8 }}>Voir aussi : </span>
            {page.related.map((r, i) => (
              <span key={r}>
                {i > 0 && " · "}
                <Link to={`/${r}`} style={{ color: BEIGE }}>{LANDING_PAGES[r].navLabel}</Link>
              </span>
            ))}
            {ARTICLES.filter((x) => x.related.includes(page.slug)).map((x) => (
              <span key={x.slug}> · <Link to={`/blog/${x.slug}`} style={{ color: BEIGE }}>{x.short}</Link></span>
            ))}
            {isPro && <> · <Link to="/business" style={{ color: BEIGE }}>Offre entreprises</Link></>}
          </nav>
        </div>
      </div>
    </>
  );
}
