import { useEffect, useRef, useState } from "react";
import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";
import { REVIEWS, GOOGLE_REVIEWS_URL } from "../constants/reviews";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const SPEED = 40; // pixels par seconde
const RESUME_DELAY = 2500; // reprise après un geste du visiteur (ms)

// Avis clients en texte complet (lisibles et indexables), dans un bandeau qui défile
// tout seul en boucle. Il s'arrête au survol, au toucher, au clavier ou avec le bouton
// pause, et on peut toujours le faire glisser soi-même.
export default function Testimonials() {
  const { trackEvent } = useAnalytics();

  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const autoScroll = !reducedMotion && !paused;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !autoScroll) return undefined;

    let frame = 0;
    let last = 0;
    let position = track.scrollLeft;
    let hovered = track.matches(":hover");
    let touching = false;
    let visible = false;
    let resumeAt = 0;

    const tick = (now) => {
      const elapsed = Math.min(now - last, 100);
      last = now;
      const held = hovered || touching || now < resumeAt || track.matches(":focus-visible");
      if (held || !visible) {
        position = track.scrollLeft;
      } else {
        // Les avis sont affichés deux fois : on revient d'une série en arrière, sans saut visible.
        const loop = track.children[REVIEWS.length].offsetLeft - track.children[0].offsetLeft;
        position += (SPEED * elapsed) / 1000;
        if (position >= loop) position -= loop;
        track.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    const hold = () => { resumeAt = performance.now() + RESUME_DELAY; };
    const enter = (e) => { if (e.pointerType === "mouse") hovered = true; };
    const leave = (e) => { if (e.pointerType === "mouse") hovered = false; };
    const touchStart = () => { touching = true; };
    const touchEnd = () => { touching = false; hold(); };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(track);
    track.addEventListener("pointerenter", enter);
    track.addEventListener("pointerleave", leave);
    track.addEventListener("touchstart", touchStart, { passive: true });
    track.addEventListener("touchend", touchEnd);
    track.addEventListener("touchcancel", touchEnd);
    track.addEventListener("wheel", hold, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("pointerenter", enter);
      track.removeEventListener("pointerleave", leave);
      track.removeEventListener("touchstart", touchStart);
      track.removeEventListener("touchend", touchEnd);
      track.removeEventListener("touchcancel", touchEnd);
      track.removeEventListener("wheel", hold);
    };
  }, [autoScroll]);

  // Série doublée pour la boucle ; la copie est masquée aux lecteurs d'écran.
  const cards = reducedMotion ? REVIEWS : [...REVIEWS, ...REVIEWS];

  const cardStyle = {
    flex: "0 0 auto",
    background: "linear-gradient(135deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.45) 100%)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "28px",
    padding: "24px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    margin: 0,
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" style={{ padding: "100px 0" }}>
      <div style={{ textAlign: "center", marginBottom: "40px", padding: "0 20px" }}>
        <h2 id="testimonials-title" style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.4rem, 6vw, 3.5rem)", color: "white", fontWeight: 300, textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>
          Vos <span style={{ fontStyle: "italic", color: "#f6decd" }}>Expériences</span>
        </h2>
        <p style={{ color: "#ffffff", letterSpacing: "3px", fontSize: "14px", fontWeight: "bold", marginTop: "15px", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
          <span aria-hidden="true" style={{ color: "#f6decd" }}>★★★★★ </span>PLUS DE 10 AVIS GOOGLE
        </p>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Avis clients, défilement horizontal"
        tabIndex={0}
        style={{ display: "flex", alignItems: "flex-start", gap: "24px", overflowX: "auto", padding: "10px 20px 25px", scrollbarWidth: "none" }}
      >
        {cards.map((r, i) => (
          <figure
            key={`${r.name}-${i}`}
            aria-hidden={i >= REVIEWS.length || undefined}
            style={{ ...cardStyle, width: r.text.length > 700 ? "min(640px, 90vw)" : r.text.length > 350 ? "min(440px, 90vw)" : "min(360px, 86vw)" }}
          >
            <div aria-hidden="true" style={{ color: "#f6decd", letterSpacing: "3px" }}>★★★★★</div>
            <blockquote style={{ margin: 0, fontSize: "15px", lineHeight: 1.5, fontWeight: 300, display: "grid", gap: "8px" }}>
              {`«\u00a0${r.text}\u00a0»`.split(/\n+/).map((p) => <p key={p}>{p}</p>)}
            </blockquote>
            <figcaption style={{ borderTop: "1px solid rgba(246,222,205,0.2)", paddingTop: "14px" }}>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>{r.name}</div>
              <div style={{ fontSize: "13px", color: "#f6decd" }}>{r.trip}</div>
              <div style={{ fontSize: "13px", opacity: 0.7, marginTop: "2px" }}>{r.source}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "14px", marginTop: "25px", padding: "0 20px" }}>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Relancer le défilement des avis" : "Mettre en pause le défilement des avis"}
            style={{ width: "48px", height: "48px", borderRadius: "50%", border: "1px solid #f6decd", color: "#f6decd", background: "rgba(0,0,0,0.25)", cursor: "pointer", display: "grid", placeItems: "center" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              {paused ? <path d="M3 1l10 6-10 6z" /> : <path d="M2 1h3v12H2zM9 1h3v12H9z" />}
            </svg>
          </button>
        )}
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent(ANALYTICS_EVENTS.GOOGLE_REVIEWS_CLICKED)}
          style={{ display: "inline-block", border: "1px solid #f6decd", color: "#f6decd", padding: "18px 45px", borderRadius: "50px", fontSize: "13px", fontWeight: "bold", letterSpacing: "3px", textDecoration: "none", background: "rgba(0,0,0,0.25)" }}
        >
          VOIR TOUS LES AVIS SUR GOOGLE
        </a>
      </div>
    </section>
  );
}
