import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, lazy, Suspense } from "react";
import BackgroundVideo from "./components/BackgroundVideo";
import Header from "./components/Header";
import DevisPage from "./components/DevisPage";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import B2B from "./components/B2B";
import Testimonials from "./components/Testimonials";
import FormuleDetail from "./components/FormuleDetail";
import LandingPage from "./components/LandingPage";
import BusinessPage from "./components/BusinessPage";
import ChatBot from "./components/ChatBot";
import SEO from "./components/SEO";
import ErrorBoundary from "./components/ErrorBoundary";
import Legal from "./components/Legal";
import NotFound from "./components/NotFound";
import Article from "./components/Article";
import CookieBanner from "./components/CookieBanner";
import Footer from "./components/Footer";
import DemoMode from "./components/DemoMode";
import { FORMULES } from "./constants/formules";
import { LANDING_PAGES } from "./constants/landingPages";
import { ARTICLES } from "./constants/articles";

// Lazy-load Contact component pour optimiser les performances
const Contact = lazy(() => import("./components/Contact"));

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const id = hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return undefined;
    }
    // La section n'existe pas encore : la page précédente finit sa transition, ou Contact se charge
    const observer = new MutationObserver(() => {
      const el = document.getElementById(id);
      if (!el) return;
      observer.disconnect();
      el.scrollIntoView();
    });
    observer.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash, key]);
  return null;
}

// Utiliser les formules centralisées
const detailsFormules = Object.fromEntries(
  Object.entries(FORMULES).map(([key, formule]) => [
    key,
    {
      titre: formule.titre,
      prix: formule.prix,
      description: formule.description,
      inclusions: formule.inclusions,
      lienStripe: formule.lienStripe
    }
  ])
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        <Route path="/" element={
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <SEO
              title="Hiba Travel Planner — L'Évasion Redéfinie"
              description="Organisation de voyages sur mesure pour particuliers et entreprises. Séjours sérénité, week-ends express, grands voyages ou projets sur mesure. Hiba planifie vos rêves."
              keywords="voyage sur mesure, travel planner, organisation voyage, séjour vacances, weekend trip, agence voyage"
              url="https://hibatravelplanner.com"
            />
            <main id="main-content">
              <Hero />
              <Features />
              <B2B />
              <Testimonials />
              <About />
              <Suspense fallback={<div style={{ height: '600px' }} />}>
                <Contact />
              </Suspense>
            </main>
          </motion.div>
        } />

        <Route path="/business" element={
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <SEO
              title="Hiba Travel Planner B2B — Voyages d'entreprise sur mesure"
              description="Solutions de voyages d'entreprise, séminaires et incentives. Hiba organise les déplacements professionnels et événements d'équipe pour maximiser l'impact et le bien-être."
              keywords="voyage entreprise, séminaire, incentive, voyage B2B, team building"
              url="https://hibatravelplanner.com/business"
            />
            <main>
              <BusinessPage />
            </main>
          </motion.div>
        } />

        <Route path="/legal" element={
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <SEO
              title="Mentions Légales & Politique de Confidentialité — Hiba Travel Planner"
              description="Mentions légales, politique de confidentialité RGPD et conditions d'utilisation de Hiba Travel Planner."
              keywords="mentions légales, politique confidentialité, RGPD, conditions utilisation"
              url="https://hibatravelplanner.com/legal"
            />
            <Legal />
          </motion.div>
        } />

        <Route path="/devis" element={
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <main id="main-content">
              <DevisPage />
            </main>
          </motion.div>
        } />

        {/* Pages d'atterrissage SEO (contenu dans constants/landingPages.js) */}
        {Object.keys(LANDING_PAGES).map((slug) => (
          <Route key={slug} path={`/${slug}`} element={
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              <main id="main-content">
                <LandingPage slug={slug} />
              </main>
            </motion.div>
          } />
        ))}

        {Object.entries(detailsFormules).map(([id, info]) => (
          <Route key={id} path={`/formule/${id}`} element={<FormuleDetail id={id} {...info} />} />
        ))}

        {/* Blog (contenu dans constants/articles.js) */}
        {ARTICLES.map((a) => (
          <Route key={a.slug} path={`/blog/${a.slug}`} element={
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              <main id="main-content">
                <Article article={a} />
              </main>
            </motion.div>
          } />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <div style={{ position: 'relative', width: '100%' }}>
        <BackgroundVideo />
        <Header />
        <AnimatedRoutes />
        <Footer />
        <ChatBot />
        <CookieBanner />
        <DemoMode />
      </div>
      </Router>
    </ErrorBoundary>
  );
}