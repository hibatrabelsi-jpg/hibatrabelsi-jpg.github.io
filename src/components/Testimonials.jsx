import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";
import { REVIEWS, GOOGLE_REVIEWS_URL } from "../constants/reviews";

// Avis clients en texte (lisibles et indexables), dans un bandeau que l'on fait
// défiler soi-même (glisser au doigt ou à la souris), sans défilement automatique.
export default function Testimonials() {
  const { trackEvent } = useAnalytics();

  const cardStyle = {
    flex: "0 0 auto",
    width: "min(360px, 82vw)",
    scrollSnapAlign: "start",
    background: "linear-gradient(135deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.45) 100%)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "28px",
    padding: "28px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    margin: 0,
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" style={{ padding: "100px 0" }}>
      <div style={{ textAlign: "center", marginBottom: "40px", padding: "0 20px" }}>
        <h2 id="testimonials-title" style={{ fontFamily: "serif", fontSize: "clamp(2.4rem, 6vw, 3.5rem)", color: "white", fontWeight: 300, textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
          Vos <span style={{ fontStyle: "italic", color: "#f6decd" }}>Expériences</span>
        </h2>
        <p style={{ color: "#ffffff", letterSpacing: "3px", fontSize: "14px", fontWeight: "bold", marginTop: "15px", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
          <span aria-hidden="true" style={{ color: "#f6decd" }}>★★★★★ </span>PLUS DE 10 AVIS GOOGLE
        </p>
      </div>

      <div
        role="region"
        aria-label="Avis clients, faites défiler horizontalement"
        tabIndex={0}
        style={{ display: "flex", gap: "20px", overflowX: "auto", scrollSnapType: "x mandatory", padding: "10px max(20px, calc((100vw - 1200px) / 2)) 25px", scrollbarWidth: "thin" }}
      >
        {REVIEWS.map((r) => (
          <figure key={r.name + r.trip} style={cardStyle}>
            <div aria-hidden="true" style={{ color: "#f6decd", letterSpacing: "3px" }}>★★★★★</div>
            <blockquote style={{ margin: 0, fontSize: "15.5px", lineHeight: 1.65, fontWeight: 300, flex: 1 }}>
              « {r.text} »
            </blockquote>
            <figcaption style={{ borderTop: "1px solid rgba(246,222,205,0.2)", paddingTop: "14px" }}>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>{r.name}</div>
              <div style={{ fontSize: "13px", color: "#f6decd" }}>{r.trip}</div>
              <div style={{ fontSize: "12px", opacity: 0.7, marginTop: "2px" }}>{r.source}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "35px" }}>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent(ANALYTICS_EVENTS.GOOGLE_REVIEWS_CLICKED)}
          style={{ display: "inline-block", border: "1px solid #f6decd", color: "#f6decd", padding: "18px 45px", borderRadius: "50px", fontSize: "12px", fontWeight: "bold", letterSpacing: "3px", textDecoration: "none", background: "rgba(0,0,0,0.25)" }}
        >
          VOIR TOUS LES AVIS SUR GOOGLE
        </a>
      </div>
    </section>
  );
}
