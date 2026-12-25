import { Link } from "react-router-dom";
import { PRO_REFERENCES, PRO_COMMITMENTS } from "../constants/references";

// Bloc de preuves pour les acheteurs pro : projets réels + engagements.
const BEIGE = "#f6decd";
const glass = {
  background: "linear-gradient(135deg, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.45) 100%)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  borderRadius: "30px",
  padding: "clamp(25px, 4vw, 35px)",
  color: "white",
};
const h2Style = { fontFamily: "var(--serif)", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", fontWeight: 300, marginBottom: "30px", textShadow: "2px 4px 15px rgba(0, 0, 0, 0.9)" };
const grid = (min) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: "20px" });

// Photos réelles du projet : la première en grand, les autres en vignettes.
function RefPhotos({ photos }) {
  const [main, ...rest] = photos;
  const img = { width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: "16px" };
  return (
    <div style={{ display: "grid", gap: "8px", margin: "-5px -5px 4px" }}>
      <figure style={{ margin: 0 }}>
        <div style={{ aspectRatio: `${main.w} / ${main.h}`, overflow: "hidden", borderRadius: "16px" }}>
          <img src={main.src} alt={main.alt} width={main.w} height={main.h} loading="lazy" decoding="async" style={{ ...img, objectPosition: "top" }} />
        </div>
        <figcaption style={{ fontSize: "13px", opacity: 0.7, marginTop: "6px" }}>{main.caption}</figcaption>
      </figure>
      {rest.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.max(rest.length, 2)}, 1fr)`, gap: "8px" }}>
          {rest.map((p) => (
            <figure key={p.src} style={{ margin: 0 }}>
              <div style={{ aspectRatio: "4 / 3", overflow: "hidden", borderRadius: "12px" }}>
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" style={{ ...img, borderRadius: "12px" }} />
              </div>
              <figcaption style={{ fontSize: "13px", opacity: 0.7, marginTop: "4px" }}>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProReferences() {
  return (
    <>
      <section aria-labelledby="refs-title" style={{ marginBottom: "80px" }}>
        <h2 id="refs-title" style={h2Style}>Ils m'ont confié leur groupe</h2>
        <div style={grid(290)}>
          {PRO_REFERENCES.map((r) => (
            <article key={r.title} style={{ ...glass, display: "flex", flexDirection: "column", gap: "14px" }}>
              {r.photos && <RefPhotos photos={r.photos} />}
              <span style={{ color: BEIGE, fontSize: "13px", letterSpacing: "2.5px", fontWeight: 700 }}>{r.tag}</span>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "24px", fontWeight: 300, lineHeight: 1.25 }}>{r.title}</h3>
              <p style={{ fontSize: "14px", opacity: 0.8 }}>{r.client}</p>
              <ul style={{ paddingLeft: "20px", display: "grid", gap: "8px", fontSize: "15px", lineHeight: 1.55, fontWeight: 300 }}>
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {r.document && <RefPhotos photos={[r.document]} />}
              {r.article && <Link to={r.article} style={{ color: BEIGE, fontSize: "15px" }}>Voir ce que j'ai pris en charge</Link>}
              {r.quote && (
                <blockquote style={{ margin: "auto 0 0", paddingTop: "14px", borderTop: "1px solid rgba(246,222,205,0.2)", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "17px", color: BEIGE }}>
                  « {r.quote.text} »
                  <footer style={{ fontFamily: "inherit", fontStyle: "normal", fontSize: "13px", color: "white", opacity: 0.75, marginTop: "6px" }}>{r.quote.author}</footer>
                </blockquote>
              )}
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="engagements-title" style={{ marginBottom: "80px" }}>
        <h2 id="engagements-title" style={h2Style}>Ma façon de travailler</h2>
        <div style={grid(260)}>
          {PRO_COMMITMENTS.map((c) => (
            <div key={c.t} style={{ ...glass, borderLeft: `3px solid ${BEIGE}` }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", color: BEIGE, fontWeight: 300, marginBottom: "12px" }}>{c.t}</h3>
              <p style={{ fontSize: "16px", lineHeight: 1.7, opacity: 0.92, fontWeight: 300 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
