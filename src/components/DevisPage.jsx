import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SEO from "./SEO";
import { CALENDLY_URL } from "../constants/landingPages";
import { TEXT_ON_VIDEO } from "../constants/theme";
import { useAnalytics, ANALYTICS_EVENTS } from "../hooks/useAnalytics";

// Formulaire de demande de devis (particuliers, pros, CSE, groupes). Envoi via Formspree,
// même compte que le formulaire de contact de l'accueil.
const FORMSPREE_URL = "https://formspree.io/f/mpqylnld";
const BEIGE = "#f6decd";

const TYPES = [
  { value: "individuel", label: "Voyage individuel, en couple ou en famille" },
  { value: "seminaire", label: "Séminaire / retraite d'équipe" },
  { value: "incentive", label: "Incentive / voyage de récompense" },
  { value: "cse", label: "Voyage ou sortie CSE" },
  { value: "groupe", label: "EVJF, EVJG ou voyage entre amis" },
  { value: "autre", label: "Autre projet de groupe" },
];

const glass = {
  background: "linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  borderRadius: "30px",
  padding: "clamp(25px, 5vw, 45px)",
};

const labelStyle = { display: "block", fontSize: "13px", letterSpacing: "1px", color: BEIGE, marginBottom: "8px", fontWeight: 600 };
const inputStyle = {
  width: "100%", padding: "14px 16px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.25)",
  background: "rgba(255,255,255,0.08)", color: "white", fontSize: "16px", fontFamily: "inherit",
};

function Field({ id, label, required, children }) {
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function DevisPage() {
  const [params] = useSearchParams();
  const initialType = TYPES.some((t) => t.value === params.get("type")) ? params.get("type") : "";
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const { trackEvent } = useAnalytics();

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const type = data.get("type_projet");
    data.set("_subject", `Demande de devis : ${TYPES.find((t) => t.value === type)?.label || "projet"} (${data.get("participants") || "?"} pers.)`);
    setLoading(true);
    try {
      const res = await fetch(FORMSPREE_URL, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        setStatus("SUCCESS");
        form.reset();
        trackEvent(ANALYTICS_EVENTS.QUOTE_FORM_SUBMIT, { type });
      } else {
        setStatus("ERROR");
        trackEvent(ANALYTICS_EVENTS.QUOTE_FORM_ERROR, { error: "submission_failed" });
      }
    } catch {
      setStatus("ERROR");
      trackEvent(ANALYTICS_EVENTS.QUOTE_FORM_ERROR, { error: "network" });
    } finally {
      setLoading(false);
    }
  };

  const twoCols = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" };

  return (
    <>
      <SEO
        title="Demande de devis : séminaire, CSE, groupe | Hiba Travel Planner"
        description="Décrivez votre séminaire, voyage CSE ou voyage de groupe en quelques lignes : dates, nombre de participants, budget. Je reviens vers vous avec une première proposition."
        keywords="devis séminaire, devis voyage CSE, devis voyage de groupe, organisation séminaire devis"
        url="https://hibatravelplanner.com/devis"
      />
      <style>{`
        .devis-form input::placeholder, .devis-form textarea::placeholder { color: rgba(255,255,255,0.6); }
        .devis-form input:focus, .devis-form select:focus, .devis-form textarea:focus { outline: 2px solid ${BEIGE}; outline-offset: 2px; }
        .devis-form select option { color: #222; }
      `}</style>

      <div style={{ minHeight: "100vh", color: "white", padding: "clamp(30px, 6vh, 70px) 20px 80px", display: "flex", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: "860px" }}>
          <header style={{ marginBottom: "35px", ...TEXT_ON_VIDEO }}>
            <span style={{ color: BEIGE, letterSpacing: "4px", fontSize: "13px", fontWeight: "bold" }}>PARTICULIERS · ENTREPRISES · CSE · GROUPES</span>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 300, lineHeight: 1.1, margin: "12px 0 18px" }}>
              Demander un <span style={{ fontStyle: "italic", color: BEIGE }}>devis</span>
            </h1>
            <p style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 300, maxWidth: "680px" }}>
              Quelques informations suffisent pour démarrer. Même si tout n'est pas encore décidé, remplissez ce que vous savez : on affinera ensemble.
            </p>
          </header>

          {status === "SUCCESS" ? (
            <div role="status" style={{ ...glass, textAlign: "center" }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 300, marginBottom: "15px" }}>Merci, votre demande est bien partie.</h2>
              <p style={{ fontSize: "17px", lineHeight: 1.6, opacity: 0.9, marginBottom: "30px" }}>Je reviens vers vous par e-mail. Si c'est urgent, vous pouvez aussi réserver un appel.</p>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" style={{ color: BEIGE }}>Réserver un appel de 30 minutes</a>
              <p style={{ marginTop: "25px" }}><Link to="/" style={{ color: "white", opacity: 0.8 }}>Retour à l'accueil</Link></p>
            </div>
          ) : (
            <form className="devis-form" onSubmit={onSubmit} style={{ ...glass, display: "grid", gap: "22px" }}>
              <input type="hidden" name="formulaire" value="Demande de devis (page /devis)" />

              <Field id="type_projet" label="Votre projet" required>
                <select id="type_projet" name="type_projet" required defaultValue={initialType} style={inputStyle}>
                  <option value="" disabled>Choisissez…</option>
                  {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </Field>

              <div style={twoCols}>
                <Field id="nom" label="Nom et prénom" required>
                  <input id="nom" name="nom" required autoComplete="name" style={inputStyle} />
                </Field>
                <Field id="organisation" label="Entreprise, CSE ou association">
                  <input id="organisation" name="organisation" autoComplete="organization" style={inputStyle} />
                </Field>
                <Field id="email" label="E-mail" required>
                  <input id="email" name="email" type="email" required autoComplete="email" style={inputStyle} />
                </Field>
                <Field id="telephone" label="Téléphone">
                  <input id="telephone" name="telephone" type="tel" autoComplete="tel" style={inputStyle} />
                </Field>
              </div>

              <div style={twoCols}>
                <Field id="participants" label="Nombre de participants" required>
                  <input id="participants" name="participants" required inputMode="numeric" placeholder="ex. 25, ou entre 80 et 100" style={inputStyle} />
                </Field>
                <Field id="dates" label="Dates ou période">
                  <input id="dates" name="dates" placeholder="ex. mai 2027, 2 nuits" style={inputStyle} />
                </Field>
                <Field id="depart" label="Ville de départ">
                  <input id="depart" name="depart" placeholder="ex. Marseille" style={inputStyle} />
                </Field>
                <Field id="destination" label="Destination envisagée">
                  <input id="destination" name="destination" placeholder="ex. Europe, bord de mer, à définir" style={inputStyle} />
                </Field>
              </div>

              <Field id="budget" label="Budget indicatif">
                <input id="budget" name="budget" placeholder="par personne ou au total, même approximatif" style={inputStyle} />
              </Field>

              <Field id="message" label="Ce qui compte pour vous">
                <textarea id="message" name="message" rows={5} placeholder="Objectif du séjour, ambiance recherchée, contraintes, ce qui n'a pas marché les fois précédentes…" style={{ ...inputStyle, resize: "vertical" }} />
              </Field>

              {status === "ERROR" && (
                <p role="alert" style={{ color: "#ffb4a8" }}>
                  L'envoi n'a pas fonctionné. Réessayez, ou écrivez-moi via le formulaire de contact de l'accueil.
                </p>
              )}

              <button type="submit" disabled={loading} style={{ background: BEIGE, color: "#3b2a1e", padding: "18px", borderRadius: "50px", border: "none", fontWeight: 800, fontSize: "14px", letterSpacing: "2px", cursor: loading ? "wait" : "pointer", opacity: loading ? 0.7 : 1 }}>
                {loading ? "ENVOI…" : "ENVOYER MA DEMANDE"}
              </button>
              <p style={{ fontSize: "13px", opacity: 0.75, textAlign: "center" }}>
                Vos informations servent uniquement à répondre à votre demande. <Link to="/legal" style={{ color: BEIGE }}>Confidentialité</Link>
              </p>
            </form>
          )}

          <p style={{ textAlign: "center", marginTop: "25px", fontSize: "15px", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
            Vous préférez en parler de vive voix ?{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" style={{ color: BEIGE }}>Réservez un appel de 30 minutes</a>
          </p>
        </div>
      </div>
    </>
  );
}
