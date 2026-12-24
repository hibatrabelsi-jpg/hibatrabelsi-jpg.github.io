import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";

// Menu fixe en haut de toutes les pages : logo, liens principaux et bouton devis.
// Transparent en haut de page, fond sombre dès qu'on fait défiler.
export const HEADER_HEIGHT = 68;

const LINKS = [
  { to: "/travel-planner", label: "Particuliers" },
  { to: "/seminaire-entreprise", label: "Entreprises" },
  { to: "/voyage-cse", label: "CSE" },
  { to: "/evjf-voyage-groupe", label: "Groupes & EVJF" },
];

const BEIGE = "#f6decd";

export default function Header() {
  const { pathname } = useLocation();
  const { trackEvent } = useAnalytics();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermer le menu mobile à chaque changement de page
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const solid = scrolled || open;

  const linkStyle = (active) => ({
    color: active ? BEIGE : "white",
    textDecoration: "none",
    fontSize: "13px",
    letterSpacing: "1px",
    fontWeight: 500,
    padding: "8px 4px",
    borderBottom: active ? `1px solid ${BEIGE}` : "1px solid transparent",
  });

  const ctaStyle = {
    background: BEIGE,
    color: "#3b2a1e",
    padding: "11px 22px",
    borderRadius: "50px",
    fontWeight: 800,
    fontSize: "13px",
    letterSpacing: "1.5px",
    textDecoration: "none",
    whiteSpace: "nowrap",
  };

  return (
    <>
      <a
        href="#main-content"
        style={{ position: "absolute", top: "-60px", left: 0, background: BEIGE, color: "#3b2a1e", padding: "8px 16px", zIndex: 10000, fontSize: "14px", fontWeight: "bold" }}
        onFocus={(e) => (e.target.style.top = "0")}
        onBlur={(e) => (e.target.style.top = "-60px")}
      >
        Aller au contenu principal
      </a>

      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          height: `${HEADER_HEIGHT}px`,
          background: solid ? "rgba(20, 12, 8, 0.82)" : "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0))",
          backdropFilter: solid ? "blur(16px)" : "none",
          WebkitBackdropFilter: solid ? "blur(16px)" : "none",
          borderBottom: solid ? "1px solid rgba(246, 222, 205, 0.15)" : "1px solid transparent",
          transition: "background 0.4s ease, border-color 0.4s ease",
        }}
      >
        <nav aria-label="Navigation principale" style={{ maxWidth: "1200px", margin: "0 auto", height: "100%", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
          <Link to="/" aria-label="Hiba Travel Planner, accueil" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: "white" }}>
            <img src="/logo-light.png" alt="" width="40" height="40" style={{ width: 40, height: 40, objectFit: "contain" }} />
            <span style={{ fontFamily: "var(--serif)", fontSize: "20px", fontWeight: 300 }}>
              Hiba <span style={{ color: BEIGE, fontStyle: "italic" }}>Travel Planner</span>
            </span>
          </Link>

          {/* Ordinateur */}
          <div className="header-desktop" style={{ display: "flex", alignItems: "center", gap: "22px" }}>
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} style={linkStyle(pathname === l.to)}>{l.label}</Link>
            ))}
            <Link to="/devis" style={ctaStyle} onClick={() => trackEvent(ANALYTICS_EVENTS.QUOTE_CTA_CLICK, { from: "header" })}>
              DEMANDER UN DEVIS
            </Link>
          </div>

          {/* Mobile */}
          <button
            type="button"
            className="header-burger"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((o) => !o)}
            style={{ background: "transparent", border: "1px solid rgba(246,222,205,0.5)", borderRadius: "12px", color: "white", width: 44, height: 44, fontSize: "20px", cursor: "pointer" }}
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {open && (
          <div id="menu-mobile" className="header-mobile-panel" style={{ background: "rgba(20, 12, 8, 0.95)", padding: "10px 20px 25px", display: "flex", flexDirection: "column", gap: "6px", borderBottom: "1px solid rgba(246, 222, 205, 0.15)" }}>
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} style={{ ...linkStyle(pathname === l.to), fontSize: "17px", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{l.label}</Link>
            ))}
            <Link to="/devis" style={{ ...ctaStyle, textAlign: "center", marginTop: "14px", padding: "16px" }} onClick={() => trackEvent(ANALYTICS_EVENTS.QUOTE_CTA_CLICK, { from: "header_mobile" })}>
              DEMANDER UN DEVIS
            </Link>
          </div>
        )}
      </header>

      {/* Réserve la hauteur du menu fixe */}
      <div aria-hidden="true" style={{ height: `${HEADER_HEIGHT}px` }} />

      <style>{`
        .header-burger { display: none; }
        @media (max-width: 960px) {
          .header-desktop { display: none !important; }
          .header-burger { display: block; }
        }
        @media (min-width: 961px) {
          .header-mobile-panel { display: none !important; }
        }
      `}</style>
    </>
  );
}
