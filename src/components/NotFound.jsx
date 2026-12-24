import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { TEXT_ON_VIDEO } from "../constants/theme";

// Adresse inconnue : message clair et retour vers le site.
export default function NotFound() {
  return (
    <main id="main-content" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", padding: "40px 20px", textAlign: "center", color: "white", ...TEXT_ON_VIDEO }}>
      <Helmet>
        <title>Page introuvable | Hiba Travel Planner</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 300, lineHeight: 1.1 }}>
        Cette page <span style={{ fontStyle: "italic", color: "#f6decd" }}>n'existe pas.</span>
      </h1>
      <p style={{ fontSize: "18px", lineHeight: 1.6 }}>Le lien est peut-être ancien, ou l'adresse mal recopiée.</p>
      <Link to="/" style={{ background: "#f6decd", color: "#3b2a1e", padding: "18px 40px", borderRadius: "50px", fontWeight: 800, fontSize: "13px", letterSpacing: "2px", textDecoration: "none", textShadow: "none" }}>
        RETOUR À L'ACCUEIL
      </Link>
    </main>
  );
}
