// Consentement cookies : Google Analytics n'est chargé qu'après accord du visiteur.
const GA_ID = "G-6W134W84J8";

// Événement envoyé par le pied de page pour rouvrir la bannière
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

export function loadAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js attend l'objet `arguments`, pas un tableau
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function clearAnalyticsCookies() {
  const domain = window.location.hostname.replace(/^www\./, "");
  document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => n.startsWith("_ga")).forEach((name) => {
    const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=.${domain}`;
  });
}
